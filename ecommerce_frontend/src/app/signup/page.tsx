import AuthLayout from "../../components/AuthLayout";
import SignupForm from "../../components/SignUpForm";


export default function SignupPage() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to continue"
    >
      <SignupForm />
      
    </AuthLayout>
  );
}
