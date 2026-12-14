<<<<<<< HEAD
function Input({ label, id, error, required = false, ...rest }) {
=======
function Input({ label, id, error, ...rest }) {
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  const borderClass = error ? "border-red-400" : "border-border";

  return (
    <div className="flex flex-col gap-2">
<<<<<<< HEAD
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`auth-input h-12 rounded-lg border bg-white px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 ${borderClass}`}
        {...rest}
      />
      {error && <p id={`${id}-error`} role="alert" className="text-xs font-semibold text-danger">{error}</p>}
=======
      <label htmlFor={id} className="text-sm text-muted">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 rounded-xl border bg-white/80 px-3.5 text-sm text-ink placeholder:text-muted/70 focus:border-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/10 ${borderClass}`}
        {...rest}
      />
      {error && <p id={`${id}-error`} className="text-sm text-danger">{error}</p>}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    </div>
  );
}

export default Input;
