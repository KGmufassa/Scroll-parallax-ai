import { SignupCard } from "../../components/auth/SignupCard";
import { AuthLayout } from "../../layouts/AuthLayout";

export default function SignupPage() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <SignupCard />
      </div>
    </AuthLayout>
  );
}
