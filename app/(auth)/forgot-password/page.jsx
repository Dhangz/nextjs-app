import AuthScreen from "@/features/auth/components/auth-screen";

export const metadata = {
  title: "Reset password",
};

export default function ForgotPasswordPage() {
  return <AuthScreen mode="reset" />;
}
