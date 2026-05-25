export default function InputField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
}) {
  const inputId = `input-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="flex flex-col mb-4 w-full flex-1">
      <label
        htmlFor={label}
        className="text-brand-beige text-sm mb-1.5 font-medium"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        required
        className="w-full px-4 py-3.5 rounded-xl transition-all duration-300
          bg-brand-beige text-brand-dark placeholder:text-gray-400
          border border-gray-100
          focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:bg-white"
      />
    </div>
  );
}
