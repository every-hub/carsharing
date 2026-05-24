import dodge from "../assets/dodge.png";
import road from "../assets/road.jpg";
import Button from "./Button.jsx";

export default function Hero() {
  // 1. Создаем функцию для плавного скролла
  const scrollToMap = () => {
    const mapElement = document.getElementById("map");
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full">
      <img
        className="w-full h-full object-cover opacity-50"
        src={road}
        alt="Background-road"
      />
      <img
        className="absolute right-[15%] bottom-[4%] w-[50%] h-auto drop-shadow-2xl z-10"
        src={dodge}
        alt="Dodge-challenger"
      />
      <div className="absolute top-[30%] left-[5%] z-20 flex flex-col items-start leading-[1.1] gap-3 xl:gap-6">
        <h1 className=" text-brand-beige text-[16px] xs:text-[24px] sm:text-[34px] md:text-[42px] lg:text-[48px] xl:text-[56px]">
          <span className="text-[1.5em] md:text-[1.7em]">Машины</span>
          <br /> на любой вкус <br />и любую цену
        </h1>
        <Button
          text="Арендовать"
          type="submit"
          onClick={scrollToMap}
          className="text-brand-dark bg-brand-yellow hover:bg-yellow-400 hover:shadow-[0_0_15px_rgba(244,196,84,0.4)] p-1 my-2 text-[8px] xs:text-[16px] sm:my-4 sm:p-2 sm:py-1 sm:text-[24px] md:px-4 md:text-[28px] md:py-3 lg:text-[36px] xl:text-[44px]"
          text={<div className="translate-y-[-5%]">Арендовать</div>}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4 xs:size-6 sm:size-10 md:size-12 lg:size-15"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
              />
            </svg>
          }
        />
      </div>
    </div>
  );
}
