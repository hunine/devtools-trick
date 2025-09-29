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
import { Select } from "@/components/ui/select";
import { Tooltip } from "@/components/ui/tooltip";
import { type SignupFormData, SignupFormSchema } from "@/entities/user";

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export default function SignupForm({ onSwitchToLogin }: Readonly<SignupFormProps>) {
  const [hidePassword, setHidePassword] = useState(true);
  const form = useForm<SignupFormData>({
    resolver: zodResolver(SignupFormSchema),
    defaultValues: {
      name: "",
      email: "",
      gender: undefined,
      password: "",
    },
    mode: "onBlur",
  });

  const togglePasswordVisibility = () => setHidePassword((prev) => !prev);

  const onSubmit = async (values: SignupFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    window.alert(`Account created for ${values.name} (${values.email})`);
  };

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="mx-auto w-full max-w-sm space-y-6 rounded-lg border border-neutral-200 bg-neutral-100 p-6 shadow-sm dark:border-neutral-700 dark:bg-[#1f1f1f]">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
          Create Account
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Enter your information to create a new account.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="John Doe"
                    type="text"
                    autoComplete="name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <FormControl>
                  <Select
                    options={genderOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder="Select gender"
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
                <div className="flex items-center gap-2">
                  <FormLabel>Password</FormLabel>
                  <Tooltip
                    content={
                      <div className="text-xs">
                        <p className="font-medium mb-1">Password requirements:</p>
                        <ul className="space-y-1">
                          <li>• At least 6 characters long</li>
                          <li>• Mix of letters, numbers recommended</li>
                        </ul>
                      </div>
                    }
                    side="top"
                  >
                    <svg
                      className="h-4 w-4 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Tooltip>
                </div>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder="********"
                      type={hidePassword ? "password" : "text"}
                      autoComplete="new-password"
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
            {form.formState.isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
      </Form>

      <div className="text-center">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-700 dark:text-neutral-100 dark:hover:text-neutral-300"
          >
            Sign in here
          </button>
        </p>
      </div>
    </div>
  );
}