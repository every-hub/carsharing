export default function Button({
  text,
  onClick,
  className = "",
  type = "button",
  icon = null,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex items-center justify-center transition-all duration-300 cursor-pointer ease-in-out hover:-translate-y-0.5
      active:scale-95 active:translate-y-0 rounded-[30px] ${className}`}
    >
      {text}
      {icon && <span className="flex items-center justify-center">{icon}</span>}
    </button>
  );
}
