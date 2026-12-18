import type { LoginValues, RegistrationValues, SignUpValues } from "@/lib/validation/auth";

export interface Workspace {
  id: string;
  name: string;
  role: string;
  href: string;
  color: string;
}

export interface AuthResult {
  ok: boolean;
  message?: string;
  workspaces: Workspace[];
}

const wait = () => new Promise((resolve) => setTimeout(resolve, 700));

/** Example workspaces for the switcher. Replace with the account's real memberships later. */
const sampleWorkspaces: Workspace[] = [
  {
    id: "personal",
    name: "Personal Workspace",
    role: "Talent / Professional",
    href: "/app/freelancer",
    color: "#0B5224",
  },
  { id: "a", name: "Company A", role: "Employee", href: "/app/employer", color: "#55834C" },
  { id: "b", name: "Company B", role: "Team Lead", href: "/app/employer", color: "#C88D14" },
  {
    id: "c",
    name: "My Business",
    role: "Organisation Owner",
    href: "/app/employer",
    color: "#2F5F2C",
  },
];

/** Mock login: always succeeds after a short delay. */
export async function logIn(values: LoginValues): Promise<AuthResult> {
  void values;
  await wait();
  return { ok: true, workspaces: sampleWorkspaces };
}

/** Mock sign-up: always succeeds after a short delay. */
export async function signUp(values: SignUpValues): Promise<AuthResult> {
  void values;
  await wait();
  return { ok: true, workspaces: sampleWorkspaces };
}

/** Mock registration: always succeeds after a short delay. */
export async function register(values: RegistrationValues): Promise<{ ok: boolean }> {
  void values;
  await wait();
  return { ok: true };
}
