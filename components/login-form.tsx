"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type LoginFormData, LoginFormSchema } from "@/entities/user";

export default function LoginForm() {
  const [hidePassword, setHidePassword] = useState(true);
  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const togglePasswordVisibility = () => setHidePassword((prev) => !prev);

  const onSubmit = async (values: LoginFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    window.alert(`Signed in as ${values.email}`);
  };

  return (
    <div className="mx-auto w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-neutral-100 p-6 shadow-sm dark:border-neutral-700 dark:bg-[#1f1f1f]">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
          Sign in
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Enter your credentials to access your workspace.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="you@example.com"
                    type="email"
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="********"
                      type={hidePassword ? "password" : "text"}
                      autoComplete="current-password"
                      {...field}
                      className="pr-20"
                    />
                  </FormControl>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={togglePasswordVisibility}
                    aria-label={
                      hidePassword ? "Reveal password" : "Hide password"
                    }
                    aria-pressed={!hidePassword}
                    className="absolute inset-y-1.5 right-1.5 h-auto px-2 text-xs text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100"
                  >
                    {hidePassword ? "Show" : "Hide"}
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
