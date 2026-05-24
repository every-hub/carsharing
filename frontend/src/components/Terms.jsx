import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function Terms() {
  const navigate = useNavigate();

  // При переходе на эту страницу автоматически скроллим в самый верх
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-brand-dark min-h-screen my-20 md:mt-30 lg:mt-50 px-4 md:px-8 text-white">
      <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-[40px] p-8 md:p-12 shadow-2xl border border-gray-800">
        {/* Шапка соглашения */}
        <div className="border-b border-gray-800 pb-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-brand-yellow">
              Пользовательское соглашение
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              Редакция от 21 мая 2026 года
            </p>
          </div>
          <Button
            text="На главную"
            onClick={() => navigate("/")}
            className="bg-transparent border border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-dark px-6 py-2"
          />
        </div>

        {/* Текстовые блоки */}
        <div className="space-y-8 text-gray-300 leading-relaxed text-base md:text-lg">
          {/* Пункт 1 */}
          <div className="bg-brand-dark/50 p-6 rounded-3xl border border-gray-800/50">
            <h3 className="text-xl font-bold text-white mb-3">
              1. Общие положения
            </h3>
            <p className="mb-2">
              1.1. Настоящее Соглашение регулирует отношения между пользователем
              и каршеринг-сервисом{" "}
              <span className="text-brand-yellow font-medium">Carrier</span> по
              поводу предоставления автомобилей в краткосрочную аренду.
            </p>
            <p>
              1.2. Использование сервиса, включая регистрацию и бронирование
              транспортных средств, означает полное и безоговорочное согласие
              пользователя с условиями данного документа.
            </p>
          </div>

          {/* Пункт 2 */}
          <div className="bg-brand-dark/50 p-6 rounded-3xl border border-gray-800/50">
            <h3 className="text-xl font-bold text-white mb-3">
              2. Требования к пользователю
            </h3>
            <p className="mb-2">
              2.1. К регистрации в сервисе допускаются лица, достигшие возраста
              **21 года** и имеющие стаж вождения категории «B» не менее **2
              лет**.
            </p>
            <p>
              2.2. Для успешной активации аккаунта пользователь обязан
              предоставить действительные фотографии паспорта и водительского
              удостоверения, а также привязать банковскую карту для
              автоматического списания средств.
            </p>
          </div>

          {/* Пункт 3 */}
          <div className="bg-brand-dark/50 p-6 rounded-3xl border border-gray-800/50">
            <h3 className="text-xl font-bold text-white mb-3">
              3. Правила аренды и эксплуатации авто
            </h3>
            <p className="mb-2">
              3.1. Перед началом поездки пользователь обязан провести визуальный
              осмотр автомобиля и зафиксировать все повреждения в приложении.
            </p>
            <p className="mb-2">
              3.2. Категорически запрещается передавать управление транспортным
              средством третьим лицам, а также управлять автомобилем в состоянии
              алкогольного или наркотического опьянения.
            </p>
            <p>
              3.3. Завершение аренды допускается только в пределах разрешенной
              зеленой зоны, указанной на интерактивной карте в личном кабинете.
            </p>
          </div>

          {/* Пункт 4 */}
          <div className="bg-brand-dark/50 p-6 rounded-3xl border border-gray-800/50">
            <h3 className="text-xl font-bold text-white mb-3">
              4. Оплата и тарификация
            </h3>
            <p className="mb-2">
              4.1. Списание денежных средств производится автоматически по
              минутным или часовым тарифам, установленным для конкретной модели
              автомобиля.
            </p>
            <p>
              4.2. В случае нехватки средств на привязанной карте на момент
              окончания поездки, сервис оставляет за собой право приостановить
              доступ к услугам и начислить пеню в размере 0.1% от суммы долга за
              каждый день просрочки.
            </p>
          </div>

          {/* Пункт 5 */}
          <div className="bg-brand-dark/50 p-6 rounded-3xl border border-gray-800/50">
            <h3 className="text-xl font-bold text-white mb-3">
              5. Штрафы и ответственность
            </h3>
            <p className="mb-2">
              5.1. Курение электронных или табачных изделий в салоне автомобиля
              — штраф **5000 сом** плюс оплата полной химчистки салона.
            </p>
            <p className="mb-2">
              5.2. Передача руля лицу, не зарегистрированному в приложении —
              штраф **50 000 сом** и вечная блокировка аккаунта.
            </p>
            <p>
              5.3. Нарушение правил парковки (эвакуация авто) — пользователь
              полностью компенсирует расходы на штрафстоянку и выплачивает
              сервису штраф в размере **3000 сом**.
            </p>
          </div>
        </div>

        {/* Футер карточки соглашения */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          Если у вас возникли вопросы по поводу условий соглашения, пожалуйста,
          свяжитесь с нашей службой поддержки по адресу{" "}
          <a href="mailto:alibekashyrbekov@gmail.com">
            <span className="text-brand-beige hover:underline">
              alibekashyrbekov@gmail.com
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
