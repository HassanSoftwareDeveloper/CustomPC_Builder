import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import LoginForm from "../features/auth/LoginForm";
import { ROLES } from "../constants/roles";
import { useAuth } from "../hooks/useAuth";

function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    return (
      <Navigate
        to={
          location.state?.from?.pathname ||
          (user.role === ROLES.ADMIN ? "/admin" : "/")
        }
        replace
      />
    );
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account."
      footer={
        <span>
          New here?{" "}
          <Link to="/signup" className="font-medium text-ink underline">
            Create an account
          </Link>
        </span>
      }
    >
      <LoginForm />
    </AuthLayout>
  );
}

export default LoginPage;
