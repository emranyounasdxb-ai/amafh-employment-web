import { AccountScreen } from "@/components/account-screen";
export const metadata = { title: "Reset password", robots: { index: false, follow: false } };
export default function Page() {
  return (
    <AccountScreen
      mode="forgot-password"
      title="Reset your password."
      intro="We will send a reset link to your account email."
    />
  );
}
