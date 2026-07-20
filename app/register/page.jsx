import {
  AuthLayout,
  RegisterForm,
} from "@/components/auth";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join TrendMart and start shopping today."
      footerText="Already have an account?"
      footerLink="/login"
      footerLabel="Sign In"
    >
      <RegisterForm />
    </AuthLayout>
  );
}