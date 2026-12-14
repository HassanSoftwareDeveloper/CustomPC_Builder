import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { ROLES } from "../../constants/roles";
import { useAuth } from "../../hooks/useAuth";
import { validateLogin } from "../../utils/validators";

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
<<<<<<< HEAD
  const [showValidation, setShowValidation] = useState(false);
  const [touched, setTouched] = useState({});

  const updateField = (setter, nextValue, field) => {
    setter(nextValue);
    setSubmitError("");
    if (showValidation || touched[field]) {
      const nextCredentials = {
        email: field === "email" ? nextValue : email,
        password: field === "password" ? nextValue : password,
      };
      setErrors(validateLogin(nextCredentials));
    }
  };

  const markTouched = (field) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateLogin({ email, password }));
  };

  const visibleError = (field) =>
    showValidation || touched[field] ? errors[field] : "";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateLogin({ email, password });
<<<<<<< HEAD
    setShowValidation(true);
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const loggedInUser = await login({ email, password });
      navigate(
        location.state?.from?.pathname ||
          (loggedInUser.role === ROLES.ADMIN ? "/admin" : "/"),
        { replace: true },
      );
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
<<<<<<< HEAD
      className="auth-form auth-form--login flex max-w-sm flex-col gap-4"
    >
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        placeholder="name@example.com"
        maxLength={254}
        required
        autoComplete="email"
        autoCapitalize="none"
        inputMode="email"
        value={email}
        onChange={(event) => updateField(setEmail, event.target.value, "email")}
        onBlur={() => markTouched("email")}
        error={visibleError("email")}
=======
      className="flex max-w-sm flex-col gap-4"
    >
      <Input
        id="email"
        type="email"
        label="Email"
        placeholder="you@gmail.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={errors.email}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      />

      <Input
        id="password"
        type="password"
        label="Password"
<<<<<<< HEAD
        placeholder="Enter your password"
        minLength={8}
        maxLength={72}
        required
        autoComplete="current-password"
        value={password}
        onChange={(event) => updateField(setPassword, event.target.value, "password")}
        onBlur={() => markTouched("password")}
        error={visibleError("password")}
      />

      {submitError && <p role="alert" className="auth-submit-error rounded-lg border border-danger/20 bg-danger/5 px-3.5 py-3 text-sm font-semibold text-danger">{submitError}</p>}
=======
        placeholder="Your password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={errors.password}
      />

      {submitError && <p className="text-sm text-danger">{submitError}</p>}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}

export default LoginForm;
