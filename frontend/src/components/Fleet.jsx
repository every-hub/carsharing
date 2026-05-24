import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CarCard from "./CarCard";

// 1. Принимаем setModalType из App.jsx
export default function Fleet({ setModalType }) {
  const [cars, setCars] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");

  const searchParam = location.state?.searchWord?.toLowerCase() || "";

  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState("Все");
  const carsPerPage = 6;

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/cars");
        if (response.ok) {
          const data = await response.json();
          setCars(data);
        }
      } catch (err) {
        console.error("Ошибка при загрузке автопарка:", err);
      }
    };

    fetchCars();
  }, []);

  // --- НОВАЯ ЛОГИКА БРОНИРОВАНИЯ ---
  const handleRentCard = async (carId) => {
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/rent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carId }),
        credentials: "include",
      });

      // Перехватываем гостя и открываем модалку входа
      if (response.status === 401) {
        if (setModalType) setModalType("login");
        return;
      }

      const data = await response.json();

      if (response.ok) {
        // Успех! Летим в личный кабинет
        navigate("/dashboard");
      } else {
        // Ошибка (нет паспорта или уже есть аренда)
        setError(data.message);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      console.error("Ошибка при бронировании из каталога:", err);
      setError("Ошибка соединения с сервером.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // --- ЛОГИКА ФИЛЬТРАЦИИ И ПОИСКА ---

  // 1. Сначала фильтруем машины по кнопкам (БМВ, Мерседес и т.д.)
  let filteredCars =
    activeFilter === "Все"
      ? cars
      : cars.filter((car) => car.brand === activeFilter);

  // 2. Если в URL есть слово из поиска, дополнительно отсеиваем машины
  if (searchParam) {
    filteredCars = filteredCars.filter((car) => {
      // Склеиваем марку и модель (например: "BMW M4") и переводим в нижний регистр
      const fullName = `${car.brand} ${car.model}`.toLowerCase();
      // Проверяем, есть ли наше слово в этом названии
      return fullName.includes(searchParam);
    });
  }

  // Если из-за поиска мы оказались на пустой странице, возвращаем на первую
  useEffect(() => {
    setCurrentPage(1);
    // Опционально: сбрасываем фильтр кнопок, если человек воспользовался поиском
    if (searchParam) setActiveFilter("Все");
  }, [searchParam]);

  const totalPages = Math.ceil(filteredCars.length / carsPerPage);
  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);

  const categories = ["Все", ...new Set(cars.map((car) => car.brand))];

  const getCount = (brand) => {
    if (brand === "Все") return cars.length;
    return cars.filter((car) => car.brand === brand).length;
  };

  const handleFilterClick = (brand) => {
    setActiveFilter(brand);
    setCurrentPage(1);
  };

  return (
    <section className="bg-brand-dark min-h-screen py-20 md:pt-30 lg:pt-50 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-brand-yellow mb-10 text-center">
          Наш автопарк
        </h1>

        {/* --- ВЫВОД ОШИБКИ БРОНИРОВАНИЯ --- */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-2xl mb-8 text-center font-medium w-full max-w-xl">
            {error}
          </div>
        )}

        {/* --- КНОПКИ ФИЛЬТРОВ --- */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((brand) => (
            <button
              key={brand}
              onClick={() => handleFilterClick(brand)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeFilter === brand
                  ? "bg-brand-yellow text-brand-dark"
                  : "bg-brand-beige text-brand-dark hover:bg-brand-yellow"
              }`}
            >
              {brand === "Все" ? "Все авто" : `${getCount(brand)} ${brand}`}
            </button>
          ))}
        </div>

        {/* --- СЕТКА МАШИН --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-12">
          {currentCars.map((car) => (
            <CarCard
              key={car.id}
              id={car.id} // Добавили ID для брони
              brand={car.brand}
              model={car.model}
              year={car.year}
              image={car.image_url}
              hourly_rate={car.hourly_rate} // Передаем цену
              onRentClick={handleRentCard} // Передаем функцию клика
            />
          ))}
        </div>

        {/* --- ПАГИНАЦИЯ --- */}
        {totalPages > 1 && (
          <div className="flex gap-4 items-center md:text-2xl lg:text-4xl">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="text-brand-yellow disabled:text-gray-600 hover:text-white transition-colors cursor-pointer"
            >
              ←
            </button>

            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center border-2 transition-colors pb-1 cursor-pointer ${
                    currentPage === pageNumber
                      ? "border-brand-yellow text-brand-yellow"
                      : "border-transparent text-white hover:border-gray-500"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="text-brand-yellow disabled:text-gray-600 hover:text-white transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
