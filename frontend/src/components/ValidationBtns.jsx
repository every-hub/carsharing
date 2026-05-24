import { useNavigate } from "react-router-dom"; // Добавляем хук для переходов
import Button from "./Button";

export default function ValidationBtns({
  isMenuOpen,
  className,
  openModal,
  isAuth,
}) {
  const navigate = useNavigate(); // Создаем "навигатор"

  // ЕСЛИ АВТОРИЗОВАН: Показываем кнопку "Кабинет"
  if (isAuth) {
    return (
      <div className={className}>
        <Button
          text="Кабинет"
          // Передаем иконку человечка прямо в твой компонент!
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          }
          className={`bg-brand-dark text-brand-beige hover:bg-gray-800 rounded-full ${
            isMenuOpen ? "p-1" : "px-6 lg:py-2 xl:py-3"
          }`}
          // При клике перекидываем на страницу кабинета
          onClick={() => navigate("/dashboard")}
        />
      </div>
    );
  }

  // ЕСЛИ НЕ АВТОРИЗОВАН: Показываем твои старые кнопки
  return (
    <div className={className}>
      <Button
        text="Войти в систему"
        className={`bg-brand-beige text-brand-dark hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] rounded-full ${
          isMenuOpen ? "p-1" : "px-6 lg:py-2 xl:py-3"
        }`}
        onClick={() => openModal("login")}
      />
      <Button
        text="Регистрация"
        className={`text-brand-beige rounded-full ${
          isMenuOpen
            ? "bg-brand-yellow p-1 hover:bg-yellow-400 hover:shadow-[0_0_15px_rgba(244,196,84,0.4)]"
            : "bg-brand-dark px-6 lg:py-2 xl:py-3 hover:bg-taupe-800 hover:shadow-[0_0_15px_rgba(0,0,0,0.2)]"
        }`}
        onClick={() => openModal("register")}
      />
    </div>
  );
}
