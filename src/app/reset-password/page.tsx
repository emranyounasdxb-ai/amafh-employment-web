import { AccountScreen } from "@/components/account-screen";
export const metadata = { title: "Choose new password", robots: { index: false, follow: false } };
export default function Page() {
  return (
    <AccountScreen
      mode="reset-password"
      title="Choose a new password."
      intro="Use a password you do not use on other websites."
    />
  );
}
