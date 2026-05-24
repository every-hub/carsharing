import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function History() {
  const navigate = useNavigate();

  // При переходе на эту страницу автоматически скроллим в самый верх
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-brand-dark min-h-screen my-20 md:mt-30 lg:mt-50 px-4 md:px-8 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Заголовок страницы */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-yellow mb-6">
            История Carrier
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            От смелой студенческой идеи до полностью автоматизированного сервиса
            каршеринга. Узнайте, как мы создаем будущее городских перемещений.
          </p>
        </div>

        {/* Временная шкала (Timeline) */}
        <div className="space-y-8 md:space-y-12">
          {/* Блок 1: Зарождение */}
          <div className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 border border-gray-800 flex flex-col md:flex-row gap-6 md:gap-12 items-center transition-transform hover:-translate-y-1 duration-300">
            <div className="md:w-1/3 text-center md:text-left">
              <span className="text-6xl font-black text-white/5 block mb-2">
                2024
              </span>
              <h3 className="text-2xl font-bold text-white">Зарождение идеи</h3>
            </div>
            <div className="md:w-2/3 text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                Всё началось с понимания простой проблемы: передвигаться по
                городу на такси дорого, а личный автомобиль требует постоянного
                обслуживания и расходов. Было принято решение создать сервис,
                который даст свободу передвижения каждому, объединив современные
                IT-технологии и комфорт.
              </p>
            </div>
          </div>

          {/* Блок 2: Разработка (с желтым акцентом) */}
          <div className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 border border-brand-yellow/30 flex flex-col md:flex-row-reverse gap-6 md:gap-12 items-center relative overflow-hidden transition-transform hover:-translate-y-1 duration-300">
            {/* Декоративный желтый блик на фоне */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 rounded-full blur-3xl -z-0 pointer-events-none"></div>

            <div className="md:w-1/3 text-center md:text-right relative z-10">
              <span className="text-6xl font-black text-brand-yellow/10 block mb-2">
                2025
              </span>
              <h3 className="text-2xl font-bold text-brand-yellow">
                Первый код и автопарк
              </h3>
            </div>
            <div className="md:w-2/3 text-gray-300 leading-relaxed text-base md:text-lg md:text-right relative z-10">
              <p>
                Были закуплены первые автомобили премиум и комфорт-класса.
                Параллельно велась активная разработка: написан первый код
                серверной части на Node.js и создан интерактивный интерфейс на
                React. Первые закрытые тесты подтвердили удобство нашей модели
                поминутной аренды.
              </p>
            </div>
          </div>

          {/* Блок 3: Запуск */}
          <div className="bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 border border-gray-800 flex flex-col md:flex-row gap-6 md:gap-12 items-center transition-transform hover:-translate-y-1 duration-300">
            <div className="md:w-1/3 text-center md:text-left">
              <span className="text-6xl font-black text-white/5 block mb-2">
                2026
              </span>
              <h3 className="text-2xl font-bold text-white">
                Уверенный запуск
              </h3>
            </div>
            <div className="md:w-2/3 text-gray-300 leading-relaxed text-base md:text-lg">
              <p>
                Сегодня Carrier — это полностью автоматизированная система. Мы
                внедрили базу данных PostgreSQL для надежного хранения истории
                поездок и строгую JWT-авторизацию. Наша миссия — сделать
                каршеринг доступным, безопасным и максимально технологичным.
              </p>
            </div>
          </div>
        </div>

        {/* Кнопка призыва к действию */}
        <div className="mt-20 text-center">
          <button
            onClick={() => navigate("/fleet")}
            className="bg-brand-yellow text-brand-dark px-10 py-4 rounded-full text-lg font-bold hover:bg-brand-beige hover:scale-105 transition-all cursor-pointer"
          >
            Оценить наш автопарк
          </button>
        </div>
      </div>
    </section>
  );
}
