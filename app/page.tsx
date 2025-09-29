"use client";

import { useState } from "react";
import LoginForm from "@/components/login-form";
import SignupForm from "@/components/signup-form";

export default function Home() {
  const [isSignupMode, setIsSignupMode] = useState(false);

  const switchToSignup = () => setIsSignupMode(true);
  const switchToLogin = () => setIsSignupMode(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-100 p-4 dark:bg-neutral-950">
      {isSignupMode ? (
        <SignupForm onSwitchToLogin={switchToLogin} />
      ) : (
        <LoginForm onSwitchToSignup={switchToSignup} />
      )}
    </main>
  );
}
