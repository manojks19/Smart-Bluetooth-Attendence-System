const Button = ({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = ""
}) => {
  const styles = {
    primary:
      "bg-primary text-white hover:bg-blue-900",
    success:
      "bg-success text-white hover:bg-green-700",
    danger:
      "bg-danger text-white hover:bg-red-700",
    outline:
      "border border-primary text-primary hover:bg-primary hover:text-white"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2 rounded-lg font-medium transition
        ${styles[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
