import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Button from "./Button";
import VerificationModal from "./VerificationModal";

export default function Dashboard({ setIsAuth }) {
  const navigate = useNavigate();

  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [startStep, setStartStep] = useState(1);
  const [userData, setUserData] = useState(null);
  const [activeRental, setActiveRental] = useState(null);

  // 1. НОВЫЙ СТЕЙТ ДЛЯ ЧЕКА (Модалка после завершения поездки)
  const [receipt, setReceipt] = useState(null);

  const fetchActiveRental = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/rent/active", {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        setActiveRental(data);
      }
    } catch (err) {
      console.error("Ошибка при загрузке аренды:", err);
    }
  };

  const fetchUserData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/user", {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
      }
    } catch (err) {
      console.error("Ошибка при загрузке данных:", err);
    }
  };

  useEffect(() => {
    fetchUserData();
    fetchActiveRental();
  }, []);

  // 2. ОБНОВЛЕННАЯ ФУНКЦИЯ (Убрали alert, добавили setReceipt)
  const handleEndRental = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/rent/end", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok) {
        // Убираем активную машину с экрана
        setActiveRental(null);
        // Открываем красивый чек
        setReceipt({
          message: data.message,
          time: data.time,
          cost: data.cost,
        });
      } else {
        alert(data.message); // Оставляем алерт только на случай системной ошибки сервера
      }
    } catch (err) {
      console.error("Ошибка при завершении:", err);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        setIsAuth(false);
        navigate("/");
      }
    } catch (err) {
      console.error("Ошибка выходя:", err);
    }
  };

  const openVerification = (stepNumber) => {
    setStartStep(stepNumber);
    setIsVerifyOpen(true);
  };

  return (
    <section className="bg-brand-dark min-h-screen pt-25 md:pt-40 lg:pt-50 px-4 md:px-8 text-white relative">
      <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 shadow-2xl border border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-gray-700 pb-6 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Личный кабинет</h1>
            {userData && (
              <p className="text-gray-400 mt-2">
                Привет, {userData.first_name}!
              </p>
            )}
          </div>
          <Button
            text="Выйти из аккаунта"
            onClick={handleLogout}
            className="text-red-500 border border-red-500 hover:bg-red-500 hover:text-white px-6 py-2 font-medium text-sm bg-transparent"
          />
        </div>

        {activeRental && (
          <div className="bg-brand-yellow rounded-3xl p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6 shadow-xl relative overflow-hidden">
            <div className="w-full md:w-1/3 h-32 flex justify-center items-center bg-brand-dark/10 rounded-2xl p-4">
              {activeRental.image_url ? (
                <img
                  src={activeRental.image_url}
                  alt={activeRental.brand}
                  className="max-h-full object-contain scale-110 drop-shadow-lg"
                />
              ) : (
                <span className="text-brand-dark font-medium">Без фото</span>
              )}
            </div>

            <div>
              <p className="text-sm font-bold text-brand-dark/50 uppercase tracking-wider mb-1">
                Текущая аренда
              </p>
              <h3 className="text-2xl md:text-3xl font-black text-brand-dark mb-4">
                {activeRental.brand} {activeRental.model}
              </h3>

              <div className="text-sm md:text-base text-brand-dark/80 mb-4 space-y-1">
                <p>Тариф: {activeRental.hourly_rate} сом / час</p>
                <p>
                  Начало:{" "}
                  {new Date(activeRental.start_time).toLocaleString("ru-RU")}
                </p>

                {/* НОВАЯ СТРОКА: Выводим адрес стоянки */}
                {activeRental.parking_address && (
                  <p className="font-semibold mt-2 text-brand-dark">
                    📍Адрес стоянки: {activeRental.parking_address}
                  </p>
                )}
              </div>
            </div>

            <div className="w-full md:w-auto mt-4 md:mt-0">
              <Button
                text="Завершить аренду"
                onClick={handleEndRental}
                className="bg-brand-dark text-white px-8 py-4 font-bold hover:bg-gray-800 w-full whitespace-nowrap shadow-lg"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-brand-dark border border-gray-700 p-6 rounded-3xl flex flex-col items-start">
            <h3 className="text-xl font-bold mb-2">Статус аккаунта</h3>
            {userData?.passport_id ? (
              <div className="w-full mt-auto">
                <p className="text-green-400 font-medium mb-4">
                  ✅ Документы подтверждены
                </p>
                <Button
                  text="Обновить данные"
                  onClick={() => openVerification(1)}
                  className="bg-transparent border border-brand-yellow text-brand-yellow px-6 py-3 font-medium hover:bg-brand-yellow hover:text-brand-dark w-full"
                />
              </div>
            ) : (
              <>
                <p className="text-gray-400 text-sm mb-6">
                  Чтобы арендовать машину, нужно подтвердить личность.
                </p>
                <Button
                  text="Привязать паспорт"
                  onClick={() => openVerification(1)}
                  className="bg-brand-yellow text-brand-dark px-6 py-3 font-medium hover:bg-yellow-400 mt-auto w-full"
                />
              </>
            )}
          </div>

          <div className="bg-brand-dark border border-gray-700 p-6 rounded-3xl flex flex-col items-start">
            <h3 className="text-xl font-bold mb-2">Способ оплаты</h3>
            {userData?.card_number ? (
              <div className="w-full mt-auto">
                <p className="text-green-400 font-medium mb-4">
                  💳 Карта привязана (**** {userData.card_number.slice(-4)})
                </p>
                <Button
                  text="Изменить карту"
                  onClick={() => openVerification(2)}
                  className="bg-transparent border border-brand-beige text-brand-beige px-6 py-3 font-medium hover:bg-white hover:text-brand-dark w-full"
                />
              </div>
            ) : (
              <>
                <p className="text-gray-400 text-sm mb-6">
                  Привяжите карту для быстрой оплаты аренды.
                </p>
                <Button
                  text="Добавить карту"
                  onClick={() => openVerification(2)}
                  className="bg-brand-beige text-brand-dark px-6 py-3 font-medium hover:bg-white mt-auto w-full"
                />
              </>
            )}
          </div>
        </div>
      </div>

      <VerificationModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        initialStep={startStep}
        onSuccess={fetchUserData}
      />

      {/* --- 3. НОВЫЙ БЛОК: КРАСИВАЯ МОДАЛКА С ЧЕКОМ --- */}
      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-[#1A1A1A] border border-gray-700 w-full max-w-sm p-8 rounded-[30px] flex flex-col items-center shadow-2xl relative">
            {/* Иконка успеха */}
            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-3xl mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              ✓
            </div>

            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              {receipt.message}
            </h3>

            <div className="w-full bg-[#2A2A2A] rounded-2xl p-5 mb-8 border border-gray-700">
              <div className="flex justify-between text-gray-300 mb-3 border-b border-gray-700 pb-3">
                <span className="text-sm">Время в пути:</span>
                <span className="font-bold text-white">{receipt.time}</span>
              </div>
              <div className="flex justify-between items-center text-brand-yellow">
                <span className="text-sm font-medium">Списано:</span>
                <span className="text-xl font-black">{receipt.cost}</span>
              </div>
            </div>

            <Button
              text="Отлично!"
              onClick={() => setReceipt(null)}
              className="bg-brand-yellow text-brand-dark px-8 py-3 w-full font-bold hover:bg-yellow-400 text-lg rounded-xl transition-transform active:scale-95"
            />
          </div>
        </div>
      )}
    </section>
  );
}
