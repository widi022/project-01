"use client";

import { FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type LoginFormProps = {
  isPending: boolean;
  onSubmit: (body: { email: string; password: string }) => void;
  onRegisterClick: () => void;
};

export function LoginForm({
  isPending,
  onSubmit,
  onRegisterClick,
}: LoginFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSubmit({
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3">
        <img src="/assets/icons/Logo.png" alt="" width={38} height={38} />
        <span className="text-2xl font-bold">Booky</span>
      </div>
      <div>
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to manage your library account.
        </p>
      </div>
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Email</span>
        <Input name="email" type="email" required className="h-12 rounded-lg" />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Password</span>
        <Input name="password" type="password" required className="h-12 rounded-lg" />
      </label>
      <Button
        type="submit"
        disabled={isPending}
        className="h-12 w-full rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0]"
      >
        {isPending && <Loader2 className="size-4 animate-spin" />}
        Login
      </Button>
      <p className="text-center text-sm">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={onRegisterClick}
          className="font-semibold text-[#1C65DA]"
        >
          Register
        </button>
      </p>
    </form>
  );
}
