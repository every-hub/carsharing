import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react"; // Оставили только один правильный импорт

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Fleet from "./components/Fleet.jsx";
import AuthModal from "./components/AuthModal.jsx";
import Dashboard from "./components/Dashboard.jsx";
import MapSection from "./components/MapSection.jsx";
import WhyUs from "./components/WhyUs.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Terms from "./components/Terms.jsx";
import History from "./components/History.jsx";
import Footer from "./components/Footer.jsx";

function HomePage({ setModalType }) {
  return (
    <>
      <Hero />
      <HowItWorks />
      <MapSection openAuthModal={() => setModalType("login")} />
      <WhyUs />
    </>
  );
}

export default function App() {
  const [modalType, setModalType] = useState(null);
  const [isAuth, setIsAuth] = useState(false);

  // === ДОБАВЛЯЕМ ПРОВЕРКУ СЕССИИ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ===
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/check-auth", {
          method: "GET",
          credentials: "include", // Обязательно, чтобы браузер отправил куку
        });

        const data = await response.json();

        if (data.authorized) {
          setIsAuth(true); // Если сервер подтвердил куку, сразу включаем статус "Авторизован"
        } else {
          setIsAuth(false);
        }
      } catch (err) {
        console.error("Ошибка проверки авторизации:", err);
        setIsAuth(false);
      }
    };

    verifyUser();
  }, []); // Пустой массив [] означает, что это сработает 1 раз при открытии/обновлении сайта
  // ========================================================

  return (
    <Router>
      <div className="bg-brand-dark min-h-screen text-white">
        <Header isAuth={isAuth} onLoginSuccess={() => setIsAuth(true)} />

        <Routes>
          {/* МЕНЯЕМ ЗДЕСЬ: Передаем setModalType внутрь HomePage */}
          <Route path="/" element={<HomePage setModalType={setModalType} />} />

          {/* If URL равен /fleet — показываем твою новую страницу с машинами */}
          <Route
            path="/fleet"
            element={<Fleet setModalType={setModalType} />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard setIsAuth={setIsAuth} />}
          />

          <Route path="/terms" element={<Terms />} />

          <Route path="/history" element={<History />} />
        </Routes>

        <AuthModal
          type={modalType}
          onClose={() => setModalType(null)}
          onChangeType={setModalType}
          // Передаем модалке пульт, чтобы она могла сказать "Юзер успешно вошел!"
          onLoginSuccess={() => setIsAuth(true)}
        />

        <Footer />
      </div>
    </Router>
  );
}
