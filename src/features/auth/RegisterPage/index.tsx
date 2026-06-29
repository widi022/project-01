"use client";

import { FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { RegisterPayload } from "@/features/auth/LoginPage/authApi";

type RegisterPageProps = {
  isPending: boolean;
  onRegister: (body: RegisterPayload) => void;
  onLoginClick: () => void;
};

export function RegisterPage({
  isPending,
  onRegister,
  onLoginClick,
}: RegisterPageProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onRegister({
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      password: String(form.get("password") || ""),
      confirmPassword: String(form.get("confirmPassword") || ""),
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-4 py-10">
      <section className="w-full max-w-2xl bg-white px-8 py-12 shadow-sm sm:px-14">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-3">
            <img src="/assets/icons/Logo.png" alt="" width={46} height={46} />
            <span className="text-3xl font-bold">Booky</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold">Register</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Create your account to start borrowing books.
            </p>
          </div>
          {[
            ["name", "Name", "text"],
            ["email", "Email", "email"],
            ["phone", "Nomor Handphone", "tel"],
            ["password", "Password", "password"],
            ["confirmPassword", "Confirm Password", "password"],
          ].map(([name, label, type]) => (
            <label key={name} className="block space-y-2">
              <span className="font-semibold">{label}</span>
              <Input name={name} type={type} required className="h-14 rounded-lg" />
            </label>
          ))}
          <Button
            type="submit"
            disabled={isPending}
            className="h-14 w-full rounded-full bg-[#1C65DA] text-lg text-white hover:bg-[#1556C0]"
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            Submit
          </Button>
          <p className="text-center">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onLoginClick}
              className="font-semibold text-[#1C65DA]"
            >
              Log In
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}
