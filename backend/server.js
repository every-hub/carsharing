import "dotenv/config";
import express, { json, urlencoded } from "express";
import pool from "./db.js";
import { genSalt, hash, compare } from "bcrypt";
import session from "express-session";
import cors from "cors";

const app = express();

// 1. НАСТРОЙКА CORS ДЛЯ REACT
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(json());
app.use(urlencoded({ extended: true }));

// 2. НАСТРОЙКА СЕССИЙ
app.use(
  session({
    secret: process.env.SESSION_SECRET || "super_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // На локальном сервере должно быть false
      maxAge: 24 * 60 * 60 * 1000, // Сессия на 1 день
    },
  }),
);

// Middleware для проверки, вошел ли пользователь (пригодится для бронирования)
const checkAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Вы не авторизованы" });
  } else {
    next();
  }
};

// ==========================================
// API МАРШРУТЫ (REST API)
// ==========================================

app.get("/api/check-auth", (req, res) => {
  // Проверяем, записан ли id пользователя в сессию (убедись, что при логине ты записываешь его, например, в req.session.userId)
  if (req.session && req.session.userId) {
    return res.json({ authorized: true, userId: req.session.userId });
  } else {
    return res.json({ authorized: false });
  }
});

// ПОЛУЧЕНИЕ ДАННЫХ ПРОФИЛЯ
app.get("/api/user", checkAuth, async (req, res) => {
  try {
    const userId = req.session.userId;

    // Запрашиваем из базы все нужные поля
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, passport_id, card_number, is_verified FROM users WHERE id = $1",
      [userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка при получении профиля" });
  }
});

// ПОЛУЧЕНИЕ ДАННЫХ ДЛЯ КАРТЫ (Парковки + Свободные Машины)
app.get("/api/map-data", async (req, res) => {
  try {
    const query = `
      SELECT 
        p.id, p.lat, p.lng, p.address,
        COALESCE(json_agg(c.*) FILTER (WHERE c.id IS NOT NULL), '[]') as cars
      FROM parking_spots p
      LEFT JOIN cars c ON p.id = c.parking_spot_id AND c.is_available = TRUE
      GROUP BY p.id, p.lat, p.lng, p.address;
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error("Ошибка при загрузке карты:", err);
    res.status(500).json({ message: "Не удалось загрузить данные карты" });
  }
});

// БРОНИРОВАНИЕ АВТОМОБИЛЯ
app.post("/api/rent", checkAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const { carId } = req.body; // Получаем ID машины, которую кликнули в React

    // 1. Проверка прав: верифицирован ли юзер? (Есть ли паспорт и карта)
    const userRes = await pool.query(
      "SELECT is_verified FROM users WHERE id = $1",
      [userId],
    );
    if (!userRes.rows[0].is_verified) {
      return res.status(403).json({
        message:
          "Для аренды необходимо привязать паспорт и карту в Личном кабинете",
      });
    }

    // === НОВАЯ ПРОВЕРКА: Нет ли у юзера уже активной тачки? ===
    const activeRentRes = await pool.query(
      "SELECT id FROM rentals WHERE user_id = $1 AND status = 'active'",
      [userId],
    );
    if (activeRentRes.rows.length > 0) {
      return res.status(400).json({
        message:
          "У вас уже есть активная аренда! Завершите её, чтобы взять новую машину.",
      });
    }

    // 2. Проверка машины: свободна ли она еще?
    const carRes = await pool.query(
      "SELECT is_available FROM cars WHERE id = $1",
      [carId],
    );
    if (!carRes.rows[0].is_available) {
      return res.status(400).json({
        message: "Извините, эту машину только что забронировал кто-то другой",
      });
    }

    // 3. Старт транзакции (безопасное комбо-действие)
    await pool.query("BEGIN");

    // Шаг А: Помечаем машину как занятую
    await pool.query("UPDATE cars SET is_available = FALSE WHERE id = $1", [
      carId,
    ]);

    // Шаг Б: Создаем запись в журнале аренд
    const startTime = new Date();
    const rentalRes = await pool.query(
      "INSERT INTO rentals (user_id, car_id) VALUES ($1, $2) RETURNING *",
      [userId, carId],
    );

    // Подтверждаем оба действия!
    await pool.query("COMMIT");

    res.status(200).json({
      message: "Машина успешно забронирована!",
      rental: rentalRes.rows[0],
    });
  } catch (err) {
    // Если что-то сломалось в процессе - откатываем всё назад
    await pool.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера при бронировании" });
  }
});

// ПРОВЕРКА АКТИВНОЙ АРЕНДЫ ПОЛЬЗОВАТЕЛЯ
app.get("/api/rent/active", checkAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    // Ищем аренду со статусом 'active' и сразу подтягиваем данные о машине (марку, модель, фото)
    const rentalRes = await pool.query(
      `
      SELECT 
        r.*, 
        c.brand, 
        c.model, 
        c.image_url, 
        c.hourly_rate, 
        p.address AS parking_address 
      FROM rentals r 
      JOIN cars c ON r.car_id = c.id 
      LEFT JOIN parking_spots p ON c.parking_spot_id = p.id
      WHERE r.user_id = $1 AND r.status = 'active'
    `,
      [userId],
    );

    if (rentalRes.rows.length === 0) {
      return res.json(null); // Если поездок нет, возвращаем null
    }

    res.json(rentalRes.rows[0]);
  } catch (err) {
    console.error("Ошибка при поиске активной аренды:", err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// ЗАВЕРШЕНИЕ АРЕНДЫ И РАСЧЕТ СТОИМОСТИ
app.post("/api/rent/end", checkAuth, async (req, res) => {
  try {
    const userId = req.session.userId;

    // 1. Ищем активную аренду этого пользователя
    const rentalRes = await pool.query(
      "SELECT r.*, c.hourly_rate FROM rentals r JOIN cars c ON r.car_id = c.id WHERE r.user_id = $1 AND r.status = 'active'",
      [userId],
    );

    if (rentalRes.rows.length === 0) {
      return res.status(400).json({ message: "У вас нет активных поездок" });
    }

    const rental = rentalRes.rows[0];

    // 2. Считаем время в часах (с округлением вверх, как делают все сервисы)
    const startTime = new Date(rental.start_time);
    const endTime = new Date(); // Текущее время
    const durationMs = endTime - startTime;

    // Переводим миллисекунды в часы и округляем вверх (Math.ceil).
    // Минимально считаем как 1 час (Math.max).
    const hours = Math.max(1, Math.ceil(durationMs / (1000 * 60 * 60)));

    // 3. Считаем итоговую цену (сомы)
    const totalPrice = hours * rental.hourly_rate;

    // 4. Транзакция: обновляем аренду и освобождаем машину
    await pool.query("BEGIN");

    // Завершаем аренду, записываем время и цену
    await pool.query(
      "UPDATE rentals SET end_time = $1, status = 'completed', total_price = $2 WHERE id = $3",
      [endTime, totalPrice, rental.id],
    );

    // Снова делаем машину доступной на карте
    await pool.query("UPDATE cars SET is_available = TRUE WHERE id = $1", [
      rental.car_id,
    ]);

    await pool.query("COMMIT");

    res.json({
      message: "Поездка завершена!",
      time: `${hours} ч.`,
      cost: `${totalPrice} сом`,
    });
  } catch (err) {
    await pool.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ message: "Ошибка при завершении аренды" });
  }
});

// ПОЛУЧЕНИЕ ВСЕХ МАШИН ДЛЯ АВТОПАРКА
app.get("/api/cars", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM cars WHERE is_available = TRUE ORDER BY id ASC",
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Ошибка при получении машин:", err);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// РЕГИСТРАЦИЯ
app.post("/api/register", async (req, res) => {
  try {
    // Принимаем 4 поля из нашего AuthModal.jsx
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "Заполните все поля" });
    }

    const salt = await genSalt(10);
    const hashedPassword = await hash(password, salt);

    // Записываем в БД (и возвращаем созданного юзера с помощью RETURNING *)
    const newUser = await pool.query(
      "INSERT INTO users(first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
      [firstName, lastName, email, hashedPassword],
    );

    // Сразу сохраняем сессию
    req.session.userId = newUser.rows[0].id;
    req.session.email = email;

    res.status(201).json({ message: "Успешная регистрация!" });
  } catch (err) {
    // 23505 - код ошибки PostgreSQL, если нарушено ограничение UNIQUE (почта уже есть)
    if (err.code === "23505") {
      return res
        .status(400)
        .json({ message: "Пользователь с таким email уже существует" });
    }
    console.error(err);
    return res.status(500).json({ message: "Проблема с сервером" });
  }
});

// ВХОД
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Введите email и пароль" });
    }

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Пользователь не найден" });
    }

    const hashedPassportFromDB = result.rows[0].password;
    const passCompare = await compare(password, hashedPassportFromDB);

    if (!passCompare) {
      return res.status(400).json({ message: "Неверный пароль" });
    }

    const user = result.rows[0];

    // Сохраняем сессию
    req.session.userId = user.id;
    req.session.email = user.email;

    res.json({ message: "Успешный вход!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Проблема с сервером" });
  }
});

// ВЫХОД
app.post("/api/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Не удалось выйти" });
    }
    res.clearCookie("connect.sid");
    res.status(200).json({ message: "Вы успешно вышли" });
  });
});

// 1. СОХРАНЕНИЕ ПАСПОРТА
app.post("/api/verify-passport", checkAuth, async (req, res) => {
  try {
    const { passportId, inn, passportExpiry } = req.body;
    const userId = req.session.userId; // Безопасно берем ID юзера из его сессии

    // ВАЛИДАЦИЯ (Проверка данных)
    if (!passportId || !inn || !passportExpiry) {
      return res.status(400).json({ message: "Заполните все поля паспорта" });
    }

    if (inn.trim().length !== 14) {
      return res
        .status(400)
        .json({ message: "ИНН должен содержать ровно 14 символов" });
    }

    // Запись в базу данных
    await pool.query(
      "UPDATE users SET passport_id = $1, inn = $2, passport_expiry = $3 WHERE id = $4",
      [passportId, inn, passportExpiry, userId],
    );

    res.json({ message: "Паспортные данные успешно сохранены" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера при сохранении паспорта" });
  }
});

// 2. ПРИВЯЗКА КАРТЫ
app.post("/api/verify-card", checkAuth, async (req, res) => {
  try {
    const { cardNumber, cardCvv, cardExpiry } = req.body;
    const userId = req.session.userId;

    // ВАЛИДАЦИЯ
    if (!cardNumber || !cardCvv || !cardExpiry) {
      return res.status(400).json({ message: "Заполните все поля карты" });
    }

    const cleanCardNumber = cardNumber.replace(/\s/g, ""); // Убираем пробелы
    if (cleanCardNumber.length !== 16) {
      return res
        .status(400)
        .json({ message: "Номер карты должен состоять из 16 цифр" });
    }

    if (cardCvv.trim().length !== 3) {
      return res.status(400).json({ message: "Некорректный код CVV" });
    }

    // Сохраняем карту и автоматически ставим флаг верификации аккаунта в true
    await pool.query(
      "UPDATE users SET card_number = $1, card_cvv = $2, card_expiry = $3, is_verified = true WHERE id = $4",
      [cleanCardNumber, cardCvv, cardExpiry, userId],
    );

    res.json({ message: "Карта успешно привязана. Аккаунт верифицирован!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Ошибка сервера при привязке карты" });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Сервер работает на порту ${port}`);
});
