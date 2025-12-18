import { LoginForm } from "@/components/auth/LoginForm";
import AppLayout from "@/components/layout/AppLayout";

export default function LoginPage() {
  return (
    <AppLayout>
      <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
        <LoginForm />
      </div>
    </AppLayout>
  );
}
