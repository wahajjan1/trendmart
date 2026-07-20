import {
  AuthLayout,
  LoginForm,
} from "@/components/auth";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your TrendMart account."
      footerText="Don't have an account?"
      footerLink="/register"
      footerLabel="Create Account"
    >
      <LoginForm />
    </AuthLayout>
  );
}