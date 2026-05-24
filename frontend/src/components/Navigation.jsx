import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navigation({ className = "" }) {
  // 1. Инициализируем хуки, чтобы код знал, где мы и как переключать страницы
  const location = useLocation();
  const navigate = useNavigate();

  const linkClass =
    "text-brand-beige hover:text-brand-yellow transition-colors duration-200 px-2 py-1 cursor-pointer";

  const scrollToSection = (e, sectionId) => {
    e.preventDefault(); // Отменяем стандартный скачок

    if (location.pathname !== "/") {
      // Если мы на другой странице — летим на Главную, затем скроллим
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100); // 100 миллисекунд задержки, чтобы страница успела отрендериться
    } else {
      // Если мы уже на Главной — просто плавно едем вниз
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Функция для кнопки "Главная" (скролл в самый верх)
  const scrollToTop = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav className={`bg-brand-dark ${className}`}>
      <Link to="/" onClick={scrollToTop} className={linkClass}>
        Главная
      </Link>

      <Link to="/history" className={linkClass}>
        О нас
      </Link>

      <Link to="/fleet" className={linkClass}>
        Наш автопарк
      </Link>

      {/* 2. Заменили <Link> на <a> */}
      <a
        href="#contacts"
        onClick={(e) => scrollToSection(e, "contacts")}
        className={linkClass}
      >
        Контакты
      </a>
    </nav>
  );
}
