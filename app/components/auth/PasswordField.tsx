import { Input } from "../ui/Input";

export function PasswordField() {
  return <Input type="password" name="password" minLength={8} required aria-label="Password" />;
}
