export default function WhyUs() {
  const features = [
    {
      id: 1,
      title: "Огромный автопарк",
      desc: "Машины под любые задачи: от юрких авто для города до премиум-класса для важных бизнес-встреч.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-12 h-12 text-brand-dark mb-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Быстрая аренда 24/7",
      desc: "Бронируйте авто за пару кликов прямо в приложении. Никаких бумаг, очередей и долгих ожиданий в офисе.",
      icon: (
        <svg
          className="w-10 h-10 text-brand-dark mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Прозрачные цены",
      desc: "Платите только за время за рулем. Бензин, страховка и муниципальные парковки уже включены в стоимость.",
      icon: (
        <svg
          className="w-10 h-10 text-brand-dark mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Комфорт в любую погоду",
      desc: "Все машины регулярно проходят ТО, тщательную мойку и химчистку. Чувствуйте себя уверенно и комфортно.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-12 h-12 text-brand-dark mb-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="bg-brand-dark sm:py-10 md:py-20 lg:pt-30 px-4 md:px-8 scroll-mt-32"
    >
      {/* ИЗМЕНЕНИЕ ЗДЕСЬ: max-w-[1400px] w-full для широкого контейнера */}
      <div className="max-w-[1400px] w-full mx-auto flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-normal text-brand-yellow mb-8 md:mb-16 text-center tracking-wide relative inline-block">
          Почему мы?
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 w-16 h-[3px] bg-brand-yellow"></div>
        </h2>

        {/* Сетка карточек: gap увеличен до gap-8 для больших экранов, чтобы они не слипались */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="bg-brand-beige rounded-[20px] p-8 flex flex-col items-center text-center h-full shadow-lg">
                {feature.icon}
                <h3 className="text-lg font-bold text-brand-dark mb-4">
                  {feature.title}
                </h3>
                <p className="text-brand-dark/80 text-sm leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>

              <div className="h-2 w-full bg-brand-yellow rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
