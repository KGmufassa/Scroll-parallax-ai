import { Card } from "../ui/Card";
import { SocialSignupButton } from "./SocialSignupButton";
import { SignupForm } from "./SignupForm";

export function SignupCard() {
  return (
    <Card>
      <h1 className="text-2xl font-semibold text-slate-900">Create your account</h1>
      <p className="mt-2 text-sm text-slate-600">Join your workspace and start building cinematic scroll projects.</p>
      <SocialSignupButton />
      <div className="my-4 h-px bg-slate-200" />
      <SignupForm />
    </Card>
  );
}
