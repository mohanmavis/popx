export const RadioInput = ({ label, name, value, checked, onChange }) => (
  <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-neutral-900">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 accent-[#6c25ff] cursor-pointer"
    />
    {label}
  </label>
);
