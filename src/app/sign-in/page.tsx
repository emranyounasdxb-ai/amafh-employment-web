import { AccountScreen } from "@/components/account-screen";
export const metadata = { title: "Sign in", robots: { index: false, follow: false } };
export default function Page() {
  return (
    <AccountScreen mode="sign-in" title="Welcome back." intro="Sign in to your AMAFH account." />
  );
}
