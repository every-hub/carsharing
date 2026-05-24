import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import logo from "../assets/logo.svg";
import Navigation from "./Navigation.jsx";
import ValidationBtns from "./ValidationBtns.jsx";
import AuthModal from "./AuthModal.jsx";
import SearchBar from "./SearchBar.jsx";

// Принимаем isAuth и функцию onLoginSuccess из App.jsx
export default function Header({ isAuth, onLoginSuccess }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const handleLogoClick = () => {
    // Если юзер уже на главной странице — плавно скроллим вверх
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault(); // Останавливаем стандартную перезагрузку страницы браузером
    if (searchQuery.trim()) {
      // Переходим в автопарк и кладем наш текст в скрытый state
      navigate("/fleet", { state: { searchWord: searchQuery.trim() } });
      setSearchQuery(""); // Очищаем строку после поиска
    }
  };

  return (
    <>
      <div className="fixed z-30 top-0 w-full opacity-90 hover:opacity-100 lg:py-3 lg:px-5">
        <header className="w-full flex flex-col gap-0 p-4">
          <div className="bg-brand-yellow rounded-full flex items-center justify-between py-1 px-3 sm:py-3 md:py-3 lg:py-3 lg:px-7">
            <Link
              to="/"
              onClick={handleLogoClick}
              className="flex items-center cursor-pointer"
            >
              <img
                className="h-5 md:h-10 md:mx-3 lg:h-11 xl:h-12"
                src={logo}
                alt="logo"
              />
            </Link>

            <SearchBar
              onSubmit={handleSearch}
              // ДОБАВЛЯЕМ ЭТИ ДВЕ СТРОЧКИ:
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              // ------------------------
              className="md:p-2 lg:mx-3 lg:px-4"
            />

            <ValidationBtns
              className={"hidden lg:flex lg:gap-4"}
              openModal={setModalType}
              isAuth={isAuth} // <-- ПЕРЕДАЕМ СТАТУС В КНОПКИ
            />

            <button
              className="text-brand-beige bg-brand-dark px-1 md:px-2 md:mx-2 lg:px-2 lg:hidden rounded-md"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {/* Твоя иконка бургера */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5 md:size-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          <Navigation
            className={
              "hidden max-w-120 justify-evenly gap-4 rounded-full px-2 py-1 lg:flex lg:text-xl "
            }
          />

          {isMenuOpen && (
            <div className="flex justify-between bg-brand-dark rounded-3xl text-[10px] px-8 md:text-[20px] ">
              <Navigation
                className={"max-w-sm rounded-full flex flex-col px-4 py-2"}
              />
              <ValidationBtns
                isMenuOpen={isMenuOpen}
                openModal={setModalType}
                className={
                  "justify-between flex flex-col my-3 md:justify-around"
                }
                isAuth={isAuth} // <-- ПЕРЕДАЕМ СТАТУС В МОБИЛЬНЫЕ КНОПКИ ТОЖЕ
              />
            </div>
          )}
        </header>
      </div>

      <AuthModal
        type={modalType}
        onClose={() => setModalType(null)}
        onChangeType={setModalType}
        onLoginSuccess={onLoginSuccess} // <-- ПЕРЕДАЕМ ФУНКЦИЮ УСПЕХА
      />
    </>
  );
}
