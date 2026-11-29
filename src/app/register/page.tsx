import { AccountScreen } from "@/components/account-screen";
export const metadata = { title: "Create account", robots: { index: false, follow: false } };
export default function Page() {
  return (
    <AccountScreen
      mode="register"
      title="Create your AMAFH account."
      intro="Create your account to apply for jobs or register your company."
    />
  );
}
