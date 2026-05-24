import { useState, useEffect } from "react";
import InputField from "./InputField";
import Button from "./Button";

export default function VerificationModal({
  isOpen,
  onClose,
  initialStep = 1,
  onSuccess,
}) {
  // Память текущего шага (1 - Паспорт, 2 - Карта)
  const [step, setStep] = useState(initialStep);
  const [error, setError] = useState("");

  // Состояния для полей паспорта
  const [passportId, setPassportId] = useState("");
  const [inn, setInn] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");

  // Состояния для полей карты
  const [cardNumber, setCardNumber] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");

  // Если окно открывается заново, сбрасываем шаг на тот, что просили
  useEffect(() => {
    if (isOpen) setStep(initialStep);
  }, [isOpen, initialStep]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      // ОТПРАВКА ПАСПОРТА
      try {
        const response = await fetch(
          "http://localhost:5000/api/verify-passport",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include", // Чтобы сервер знал, какая сессия отправляет данные
            body: JSON.stringify({ passportId, inn, passportExpiry }),
          },
        );

        const data = await response.json();

        if (response.ok) {
          onSuccess();
          setStep(2); // Переходим на шаг карты при успехе
        } else {
          setError(data.message || "Ошибка при сохранении паспорта");
        }
      } catch (err) {
        setError("Ошибка сети. Не удалось связаться с сервером.");
      }
    } else {
      // ОТПРАВКА КАРТЫ
      try {
        const response = await fetch("http://localhost:5000/api/verify-card", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ cardNumber, cardCvv, cardExpiry }),
        });

        const data = await response.json();

        if (response.ok) {
          console.log("Все данные успешно верифицированы!");
          onSuccess();
          onClose(); // Закрываем модалку
        } else {
          setError(data.message || "Ошибка при сохранении карты");
        }
      } catch (err) {
        setError("Ошибка сети. Не удалось связаться с сервером.");
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-brand-dark w-full max-w-md p-8 rounded-[30px] relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-6 text-brand-beige cursor-pointer text-2xl px-2 hover:bg-mauve-600 hover:rounded-full"
        >
          ✕
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col w-full mt-4">
          {step === 1 ? (
            /* --- ШАГ 1: ПАСПОРТ --- */
            <>
              <h2 className="text-3xl text-white font-bold mb-8 text-center">
                Привязка паспорта
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <InputField
                  label="ID документа"
                  placeholder="ID0000000"
                  value={passportId}
                  onChange={(e) => setPassportId(e.target.value)}
                />
                <InputField
                  label="ИНН"
                  placeholder="00000000000000"
                  value={inn}
                  onChange={(e) => setInn(e.target.value)}
                />
              </div>
              <InputField
                label="Срок действия"
                placeholder="ДД.ММ.ГГГГ"
                value={passportExpiry}
                onChange={(e) => setPassportExpiry(e.target.value)}
              />
            </>
          ) : (
            /* --- ШАГ 2: КАРТА --- */
            <>
              <h2 className="text-3xl text-white font-bold mb-8 text-center">
                Привязка карты
              </h2>
              <InputField
                label="Номер карты"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <InputField
                  label="CVV"
                  placeholder="***"
                  type="password"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                />
                <InputField
                  label="Срок действия"
                  placeholder="ММ/ГГ"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                />
              </div>
            </>
          )}

          {/* КНОПКИ НАВИГАЦИИ */}
          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
          <div className="flex gap-4 mt-8 w-full">
            <Button
              text="Назад"
              type="button"
              onClick={() => (step === 2 ? setStep(1) : onClose())}
              className="w-1/2 border border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-dark bg-transparent py-3"
            />
            <Button
              text={step === 1 ? "Дальше" : "Отправить"}
              type="submit"
              className="w-1/2 bg-brand-yellow text-brand-dark hover:bg-yellow-400 py-3"
            />
          </div>

          {/* ПОЛОСКИ ПРОГРЕССА (как в твоей Фигме) */}
          <div className="flex justify-center gap-2 mt-8">
            <div
              className={`h-1.5 w-12 rounded-full ${step === 1 ? "bg-brand-yellow" : "bg-white"}`}
            />
            <div
              className={`h-1.5 w-12 rounded-full ${step === 2 ? "bg-brand-yellow" : "bg-white"}`}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
