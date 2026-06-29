import { LoginForm } from "./LoginForm";

type LoginPageProps = {
  isPending: boolean;
  onLogin: (body: { email: string; password: string }) => void;
  onRegisterClick: () => void;
};

export function LoginPage({
  isPending,
  onLogin,
  onRegisterClick,
}: LoginPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-4 py-10">
      <section className="w-full max-w-lg bg-white px-8 py-12 shadow-sm sm:px-14">
        <LoginForm
          isPending={isPending}
          onSubmit={onLogin}
          onRegisterClick={onRegisterClick}
        />
      </section>
    </main>
  );
}
