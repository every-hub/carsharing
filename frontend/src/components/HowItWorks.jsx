export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      number: "1",
      title: "Зарегистрируйся",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.2}
          stroke="currentColor"
          className="w-16 h-16 text-brand-yellow"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      number: "2",
      title: "Выбери машину",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.2}
          stroke="currentColor"
          className="w-16 h-16 text-brand-yellow"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75 11.25 15 15 9.75M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      number: "3",
      title: "Забронируй",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.2}
          stroke="currentColor"
          className="w-16 h-16 text-brand-yellow"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 2.25c-2.485 0-4.5 2.015-4.5 4.5v10.5c0 2.485 2.015 4.5 4.5 4.5s4.5-2.015 4.5-4.5V6.75c0-2.485-2.015-4.5-4.5-4.5Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 16.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      number: "4",
      title: "Поехали",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-16 h-16 text-brand-yellow"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-brand-dark sm:pt-10 md:pt-20 lg:pt-30 px-4 md:px-8">
      {/* ИЗМЕНЕНИЕ: max-w-[1400px] вместо 1200px */}
      <div className="max-w-[1400px] w-full mx-auto flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-normal text-brand-yellow mb-8 md:mb-16 text-center tracking-wide relative inline-block">
          Как это работает?
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 w-24 h-[3px] bg-brand-yellow"></div>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
          {steps.map((step) => (
            <div
              key={step.id}
              className="border-2 border-brand-yellow rounded-[40px] p-10 flex flex-col items-center text-center bg-transparent transition-transform hover:-translate-y-2 duration-300"
            >
              <span className="text-4xl font-light text-white mb-2">
                {step.number}
              </span>

              <div className="w-8 h-[2px] bg-white mb-6"></div>

              <p className="text-white text-lg md:text-2xl font-normal tracking-wide mb-10 leading-snug">
                {step.title}
              </p>

              <div className="mt-auto">{step.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
