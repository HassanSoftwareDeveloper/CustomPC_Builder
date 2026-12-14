import { useState } from "react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { validateSignup } from "../../utils/validators";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const INITIAL_VALUES = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function SignupForm() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
<<<<<<< HEAD
  const [showValidation, setShowValidation] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = (event) => {
    const nextValues = { ...values, [event.target.name]: event.target.value };
    setValues(nextValues);
    setSubmitError("");
    if (showValidation || touched[event.target.name]) setErrors(validateSignup(nextValues));
  };

  const markTouched = (field) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateSignup(values));
  };

  const visibleError = (field) =>
    showValidation || touched[field] ? errors[field] : "";

=======

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateSignup(values);
<<<<<<< HEAD
    setShowValidation(true);
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      await signup(values);
      navigate("/");
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
<<<<<<< HEAD
    <form onSubmit={handleSubmit} noValidate className="auth-form auth-form--signup flex flex-col gap-4">
=======
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      <Input
        id="name"
        name="name"
        label="Full name"
<<<<<<< HEAD
        placeholder="e.g. Hassan Ali"
        maxLength={80}
        minLength={2}
        required
        autoComplete="name"
        autoCapitalize="words"
        value={values.name}
        onChange={handleChange}
        onBlur={() => markTouched("name")}
        error={visibleError("name")}
=======
        placeholder="Your name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      />
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
<<<<<<< HEAD
        placeholder="name@example.com"
        maxLength={254}
        required
        autoComplete="email"
        autoCapitalize="none"
        inputMode="email"
        value={values.email}
        onChange={handleChange}
        onBlur={() => markTouched("email")}
        error={visibleError("email")}
=======
        placeholder="you@gmail.com"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      />
      <Input
        id="password"
        name="password"
        type="password"
        label="Password"
<<<<<<< HEAD
        placeholder="Create a password"
        minLength={8}
        maxLength={72}
        required
        autoComplete="new-password"
        value={values.password}
        onChange={handleChange}
        onBlur={() => markTouched("password")}
        error={visibleError("password")}
      />
      <p className="-mt-2 text-[11px] leading-5 text-muted">Use 8-72 characters. A memorable passphrase is fine; spaces are allowed.</p>
=======
        placeholder="At least 8 characters"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      <Input
        id="confirmPassword"
        name="confirmPassword"
        type="password"
        label="Confirm password"
<<<<<<< HEAD
        placeholder="Repeat the same password"
        minLength={8}
        maxLength={72}
        required
        autoComplete="new-password"
        value={values.confirmPassword}
        onChange={handleChange}
        onBlur={() => markTouched("confirmPassword")}
        error={visibleError("confirmPassword")}
      />
      {submitError && <p role="alert" className="auth-submit-error rounded-lg border border-danger/20 bg-danger/5 px-3.5 py-3 text-sm font-semibold text-danger">{submitError}</p>}
=======
        placeholder="Type it again"
        value={values.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />
      {submitError && <p className="text-sm text-danger">{submitError}</p>}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}

export default SignupForm;
