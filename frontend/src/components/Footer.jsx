import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      id="contacts"
      className="bg-brand-dark pt-10 mt-10 lg:pt-20 pb-8 px-4 md:px-8 border-t border-[#FFFFFF10]"
    >
      <div className="max-w-[1400px] w-full mx-auto flex flex-col">
        {/* ВЕРХНЯЯ ЧАСТЬ: Три колонки */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Колонка 1: Изучить */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl text-brand-yellow font-normal mb-2">
              Изучить
            </h3>
            <Link
              to="/about"
              className="text-white/80 hover:text-brand-yellow transition-colors text-lg"
            >
              О нас
            </Link>
            <Link
              to="/fleet"
              className="text-white/80 hover:text-brand-yellow transition-colors text-lg"
            >
              Автопарк
            </Link>
            <Link
              to="/terms"
              className="text-white/80 hover:text-brand-yellow transition-colors text-lg"
            >
              Пользовательское соглашение
            </Link>
          </div>

          {/* Колонка 2: Подписаться */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl text-brand-yellow font-normal mb-2">
              Подписаться
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-white/80 hover:text-brand-yellow transition-colors flex items-center gap-3 text-lg"
            >
              {/* Новая, правильная иконка Instagram */}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-white/80 hover:text-brand-yellow transition-colors flex items-center gap-3 text-lg"
            >
              {/* Иконка Facebook */}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M18 6h-2.5a3.5 3.5 0 0 0-3.5 3.5v2.5H9v3h3v8h3.5v-8h3.1l.4-3h-3.5V9.5a.5.5 0 0 1 .5-.5h2.5V6Z"
                />
              </svg>
              Facebook
            </a>
          </div>

          {/* Колонка 3: Контакты */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl text-brand-yellow font-normal mb-2">
              Контакты
            </h3>
            <a
              href="mailto:alibekashyrbekov@gmail.com"
              className="text-white/80 hover:text-brand-yellow transition-colors flex items-center gap-3 text-lg underline underline-offset-4"
            >
              {/* Иконка Почты */}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.909A2.25 2.25 0 0 1 2.25 6.993V6.75m19.5 0v.243m0 0z"
                />
              </svg>
              alibekashyrbekov@gmail.com
            </a>
            <a
              href="tel:+7900502812"
              className="text-white/80 hover:text-brand-yellow transition-colors flex items-center gap-3 text-lg"
            >
              {/* Иконка Телефона */}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.14-3.84-6.736-6.736l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              +7 900502812
            </a>
          </div>
        </div>

        {/* НИЖНЯЯ ЧАСТЬ: Копирайт */}
        <div className="border-t border-[#FFFFFF10] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <p>Все права защищены 2026</p>
          <p>Сделал Ашырбеков Алибек</p>
        </div>
      </div>
    </footer>
  );
}
