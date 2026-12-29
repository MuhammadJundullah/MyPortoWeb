import { Suspense } from "react";
import AuthLayout from "../_components/AuthLayout";
import Loading from "../_components/Loading";
import InputForm from "./_components/InputForm";

export default function LoginPage() {
  return (
    <AuthLayout mode="login">
      <Suspense fallback={<Loading />}>
        <InputForm />
      </Suspense>
    </AuthLayout>
  );
}
