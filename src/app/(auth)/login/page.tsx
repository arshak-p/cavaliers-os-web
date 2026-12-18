import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Log in or create an account",
  description:
    "Log in to Cavaliers OS or create one account for your career and any organisation workspaces.",
};

export default function LoginPage() {
  return <AuthCard />;
}
