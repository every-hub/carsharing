import { useState, useEffect, useRef } from "react"; // <-- Добавили useRef
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Button from "./Button";

// --- НАСТРОЙКА ИКОНОК ПАРКОВКИ ---
const createCustomIcon = (isActive) => {
  return L.divIcon({
    className: "custom-icon",
    html: `<div class="w-6 h-6 rounded-full border-[3px] border-white shadow-md ${
      isActive ? "bg-brand-yellow scale-125" : "bg-blue-500"
    } transition-all duration-300"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// --- МИНИ-КОМПОНЕНТ КАРТОЧКИ ---
// --- МИНИ-КОМПОНЕНТ КАРТОЧКИ МАШИНЫ (С ВЫВОДОМ ОШИБОК) ---
const MapPopupCard = ({ spot, onClose, openAuthModal }) => {
  const [carIndex, setCarIndex] = useState(0);

  // 1. ДОБАВЛЯЕМ СТЕЙТ ДЛЯ СООБЩЕНИЯ
  const [message, setMessage] = useState({ text: "", type: "" }); // type: 'error' или 'success'

  if (!spot.cars || spot.cars.length === 0) {
    return (
      <div className="bg-brand-yellow p-6 rounded-[30px] w-[340px] text-center text-brand-dark font-medium shadow-2xl -ml-2 -mt-2 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 bg-brand-dark text-brand-yellow rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform"
        >
          ✕
        </button>
        На этой парковке пока нет машин
      </div>
    );
  }

  const car = spot.cars[carIndex];

  // Сбрасываем сообщение, если юзер листает на другую машину
  const nextCar = (e) => {
    e.stopPropagation();
    setCarIndex((prev) => (prev + 1) % spot.cars.length);
    setMessage({ text: "", type: "" });
  };
  const prevCar = (e) => {
    e.stopPropagation();
    setCarIndex((prev) => (prev - 1 + spot.cars.length) % spot.cars.length);
    setMessage({ text: "", type: "" });
  };

  const handleRent = async () => {
    setMessage({ text: "", type: "" }); // Очищаем старые сообщения перед кликом

    try {
      const response = await fetch("http://localhost:5000/api/rent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carId: car.id }),
        credentials: "include",
      });

      // Перехватываем неавторизованного юзера
      if (response.status === 401) {
        onClose();
        if (openAuthModal) openAuthModal();
        return;
      }

      const data = await response.json();

      if (response.ok) {
        // Успех! Зеленое сообщение
        setMessage({
          text: "Успешно! Машина в вашем Кабинете.",
          type: "success",
        });

        // Закрываем карточку автоматически через 2 секунды
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        // Ошибка (нет паспорта или вторая машина) -> Красное сообщение
        setMessage({ text: data.message, type: "error" });
      }
    } catch (err) {
      console.error("Ошибка бронирования:", err);
      setMessage({ text: "Ошибка сети. Попробуйте позже.", type: "error" });
    }
  };

  return (
    <div className="bg-brand-yellow p-6 rounded-[30px] w-[340px] relative shadow-2xl flex flex-col items-center -ml-2 -mt-2">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 bg-brand-dark text-brand-yellow rounded-full flex items-center justify-center font-bold text-lg hover:scale-110 transition-transform z-10 cursor-pointer"
      >
        ✕
      </button>

      {spot.cars.length > 1 && (
        <>
          <button
            onClick={prevCar}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-5xl text-brand-dark hover:scale-110 transition-transform cursor-pointer"
          >
            ‹
          </button>
          <button
            onClick={nextCar}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-5xl text-brand-dark hover:scale-110 transition-transform cursor-pointer"
          >
            ›
          </button>
        </>
      )}

      <div className="h-24 w-full flex items-center justify-center mb-6">
        {car.image_url ? (
          <img
            src={car.image_url}
            alt={car.brand}
            className="max-h-full object-contain drop-shadow-xl scale-125"
          />
        ) : (
          <div className="text-brand-dark/50 font-medium">Без фото</div>
        )}
      </div>

      <div className="w-full text-lg mb-4 px-4">
        <p className="mb-2">
          <span className="text-white font-normal">Марка: </span>
          <span className="text-brand-dark font-extrabold">
            {car.brand} {car.model}
          </span>
        </p>
        <p className="mb-2">
          <span className="text-white font-normal">Адрес: </span>
          <span className="text-brand-dark">{spot.address}</span>
        </p>
        <div className="flex items-center gap-2">
          <span className="text-white font-normal">Топливо:</span>
          <div className="w-24 h-3 bg-brand-dark rounded-full overflow-hidden">
            <div
              className="bg-green-600 h-full"
              style={{ width: car.fuel }}
            ></div>
          </div>
          <span className="text-white font-normal">{car.fuel}</span>
        </div>
      </div>

      {/* 2. БЛОК ВЫВОДА СООБЩЕНИЙ ПЕРЕД КНОПКОЙ */}
      {message.text && (
        <div
          className={`w-full text-center text-sm font-bold mb-3 px-2 leading-tight ${
            message.type === "error" ? "text-red-600" : "text-green-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <Button
        text={`${car.hourly_rate} сом / час • Бронь`}
        onClick={handleRent}
        className="bg-brand-dark text-white px-8 py-3 rounded-2xl hover:bg-gray-800 transition-colors w-[85%]"
      />
    </div>
  );
};

// --- ОСНОВНОЙ КОМПОНЕНТ КАРТЫ ---
export default function MapSection({ openAuthModal }) {
  const [activeParking, setActiveParking] = useState(null);
  const [spots, setSpots] = useState([]);

  // Создаем хранилище для ссылок на каждый маркер
  const markerRefs = useRef({});

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/map-data");
        if (response.ok) {
          const data = await response.json();
          setSpots(data);
        }
      } catch (error) {
        console.error("Ошибка при загрузке карты:", error);
      }
    };
    fetchMapData();
  }, []);

  return (
    <section
      id="map"
      className="bg-brand-dark sm:pt-10 md:pt-20 lg:pt-30 px-4 md:px-8 relative z-10"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-normal text-brand-yellow mb-16 text-center tracking-wide relative inline-block">
          Локация
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-16 h-[3px] bg-brand-yellow"></div>
        </h2>

        <div className="w-full h-[500px] md:h-[600px] rounded-[40px] overflow-hidden relative shadow-2xl border-4 border-[#2A2822]">
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[400] bg-brand-dark/80 backdrop-blur-md px-6 py-3 rounded-full border border-[#FFFFFF10] shadow-lg pointer-events-none">
            <p className="text-brand-beige text-sm md:text-base font-medium flex items-center gap-2 m-0">
              <span className="text-xl leading-none">📍</span> Нажмите на точку,
              чтобы выбрать авто
            </p>
          </div>

          <MapContainer
            center={[42.8746, 74.5898]}
            zoom={13}
            scrollWheelZoom={false}
            className="w-full h-full z-0"
          >
            <TileLayer
              attribution="&copy; OSM"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {spots.map((spot) => (
              <Marker
                key={spot.id}
                position={[spot.lat, spot.lng]}
                icon={createCustomIcon(activeParking?.id === spot.id)}
                // Сохраняем "пульт управления" этим конкретным маркером
                ref={(ref) => {
                  markerRefs.current[spot.id] = ref;
                }}
                eventHandlers={{ click: () => setActiveParking(spot) }}
              >
                <Popup className="custom-popup" closeButton={false}>
                  <MapPopupCard
                    spot={spot}
                    // 2. Прокидываем функцию дальше в карточку
                    openAuthModal={openAuthModal}
                    onClose={(e) => {
                      if (e) e.stopPropagation();
                      setActiveParking(null);
                      markerRefs.current[spot.id]?.closePopup();
                    }}
                  />
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
