import Button from "./Button"; // Импортируем твою стандартную кнопку

// Добавили пропсы: id, hourly_rate и функцию onRentClick
export default function CarCard({
  id,
  brand,
  model,
  year,
  image,
  hourly_rate,
  onRentClick,
}) {
  return (
    <div className="bg-[#1A1A1A] border border-gray-800 rounded-[30px] p-6 flex flex-col items-center transition-transform hover:-translate-y-2 duration-300 shadow-lg h-full justify-between">
      <div className="h-40 w-full flex items-center justify-center mb-6 relative">
        {image ? (
          <img
            src={image}
            alt={`${brand} ${model}`}
            // ИЗМЕНЕНИЕ ЗДЕСЬ: добавили w-full и h-full
            className="w-full h-full object-contain drop-shadow-xl"
          />
        ) : (
          <div className="w-full h-full bg-[#2A2A2A] rounded-xl flex items-center justify-center text-gray-500">
            Без фото
          </div>
        )}
      </div>

      {/* Текстовый блок */}
      <div className="text-center w-full flex-1 flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-1 text-white">
          {brand} {model}
        </h3>
        <p className="text-gray-400 text-sm mb-2">{year} год</p>
        {/* Выводим цену из БД */}
        <p className="text-brand-yellow font-bold text-lg mb-6">
          {hourly_rate} сом / час
        </p>
      </div>

      {/* Боевая кнопка бронирования */}
      <Button
        text="Забронировать"
        onClick={() => onRentClick(id)} // Передаем ID машины наверх при клике
        className="w-full bg-brand-yellow text-brand-dark font-medium py-3 rounded-2xl hover:bg-yellow-400 transition-colors"
      />
    </div>
  );
}
