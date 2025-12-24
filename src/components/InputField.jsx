export const InputField = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required,
  ...props
}) => {
  return (
    <div className="relative w-full mb-2">
      <label className="absolute -top-2.5 left-3 bg-white px-1 text-sm font-medium text-[#6c25ff] z-10">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full h-[40px] px-4 rounded-[6px] border border-[#CBCBCB] text-sm outline-none font-medium focus:border-[#6c25ff] transition-colors"
        {...props}
      />
    </div>
  );
};
