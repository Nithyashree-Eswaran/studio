import { SignupForm } from "@/components/auth/SignupForm";
import AppLayout from "@/components/layout/AppLayout";

export default function SignupPage() {
  return (
    <AppLayout>
      <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
        <SignupForm />
      </div>
    </AppLayout>
  );
}
