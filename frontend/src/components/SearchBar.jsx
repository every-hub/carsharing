export default function SearchBar({
  className = "",
  value,
  onChange,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      // ИЗМЕНЕНО: Убрали px-1, чтобы содержимое касалось краев
      className={`bg-brand-beige overflow-hidden rounded-full flex flex-1 items-center h-10 mx-1 md:h-12 lg:h-14 ${className}`}
    >
      <input
        // ИЗМЕНЕНО: Добавили pl-6 (отступ слева), чтобы текст не прилипал
        className="bg-brand-beige text-brand-dark flex-1 text-sm h-full min-w-0 pl-6 pr-2 md:text-xl outline-none placeholder-gray-500"
        type="text"
        placeholder="Найти машину"
        value={value}
        onChange={onChange}
      />
      <button
        type="submit"
        // ИЗМЕНЕНО: Убрали rounded-full, добавили px-5 для ширины клика.
        // При наведении (hover) кнопка идеально закрасит правый край формы.
        className="text-brand-dark bg-brand-beige cursor-pointer transition-colors h-full px-5 flex items-center justify-center border-l border-transparent hover:border-gray-400"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-5 md:size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </button>
    </form>
  );
}
