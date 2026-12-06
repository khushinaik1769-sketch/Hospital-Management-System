const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  error = "",
  disabled = false,
  min,
  max,
}) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>
        {label}

        {required && (
          <span style={{ color: "#dc2626" }}> *</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        min={min}
        max={max}
      />

      {error && <span className="form-error">{error}</span>}
    </div>
  );
};

export default InputField;