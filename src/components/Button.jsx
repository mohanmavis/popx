import { Link } from "react-router-dom";

export const Button = ({ children, to, className = "", ...props }) => {
  const baseStyles =
    "w-full rounded-md px-4 py-3 text-sm text-center font-semibold duration-200 cursor-pointer block";

  const handleClick = (e) => {
    const form = e.target.closest("form");
    if (form && !form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
    }
  };

  return (
    <Link
      to={to}
      className={`${baseStyles} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
};
