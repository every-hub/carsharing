import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import InputField from "./InputField.jsx";
import Button from "./Button.jsx";

export default function AuthModal({
  type,
  onClose,
  onChangeType,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [checkBox, setCheckBox] = useState(false);

  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
  }, [type]);

  if (!type) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const endPoint =
      type === "register"
        ? "http://localhost:5000/api/register"
        : "http://localhost:5000/api/login";

    const userData =
      type === "register"
        ? { firstName, lastName, email, password }
        : { email, password };

    try {
      const response = await fetch(endPoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        onLoginSuccess();
        onClose();
      } else {
        setError(data.message || "Ошибка при входе");
      }
    } catch (err) {
      console.error("Ошибка сети:", err);
      setError("Не удалось подключиться к серверу");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-brand-dark w-full max-w-md p-8 rounded-[30px] relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-6 text-brand-beige cursor-pointer text-2xl px-2 hover:bg-mauve-600 hover:rounded-full"
        >
          ✕
        </button>

        {type === "register" ? (
          <form onSubmit={handleSubmit} className="flex flex-col w-full">
            <h2 className="text-3xl text-white font-bold mb-2 self-start">
              Создать аккаунт
            </h2>
            <p className="text-gray-400 text-sm mb-7 self-start">
              Уже есть аккаунт?{" "}
              <button
                type="button"
                onClick={() => onChangeType("login")}
                className="text-brand-yellow hover:underline"
              >
                Войти
              </button>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <InputField
                label="Имя"
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <InputField
                label="Фамилия"
                placeholder="Doe"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <InputField
              label="Email"
              placeholder="Example@gmail.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Пароль"
              placeholder="Example123"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex gap-3 justify-left items-center cursor-pointer">
              <input
                type="checkbox"
                id="checkbox"
                required
                accent-yellow-400
                className="w-4 h-4 accent-brand-yellow cursor-pointer"
              />
              <label
                htmlFor="checkbox"
                className="text-brand-beige cursor-pointer"
              >
                Я согласен с{" "}
                <a className="text-brand-yellow hover:underline" href="/terms">
                  пользовательским соглашением
                </a>
              </label>
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <div className="mt-6 w-full">
              <Button
                text="Отправить"
                type="submit"
                className="text-brand-beige bg-brand-yellow w-full py-3 text-2xl"
              />
            </div>
          </form>
        ) : (
          /* --- ФОРМА ВХОДА --- */
          <form onSubmit={handleSubmit} className="flex flex-col w-full">
            <h2 className="text-3xl text-white font-bold mb-2 self-start">
              Войти в аккаунт
            </h2>
            <p className="text-gray-400 text-sm mb-7 self-start">
              Нет аккаунта?{" "}
              <button
                type="button"
                onClick={() => onChangeType("register")}
                className="text-brand-yellow hover:underline"
              >
                Зарегистрироваться
              </button>
            </p>

            <InputField
              label="Email"
              placeholder="Example@gmail.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Пароль"
              placeholder="Example123"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <div className="mt-6 w-full">
              <Button
                text="Отправить"
                type="submit"
                className="text-brand-beige bg-brand-yellow w-full py-3 text-2xl"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
