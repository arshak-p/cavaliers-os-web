"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { loginSchema, signUpSchema, type LoginValues, type SignUpValues } from "@/schemas/auth";
import { authApi, type Workspace } from "@/lib/api/endpoints/auth";

type Mode = "in" | "up";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

function AuthField({ id, label, error, icon, children }: FieldProps) {
  return (
    <div className={cn("auth-f mb-3.5", error && "bad")}>
      <label htmlFor={id} className="text-green mb-1.5 block text-[13.5px] font-semibold">
        {label}
      </label>
      <div className="auth-iw border-line flex items-center gap-2.5 rounded-[14px] border-[1.5px] bg-[#FCFBF6] px-3.5">
        <span className="text-[#8A968B]" aria-hidden="true">
          {icon}
        </span>
        {children}
      </div>
      {error && (
        <small id={`${id}-er`} role="alert" className="mt-1 block text-[12.5px] text-[#A33A24]">
          {error}
        </small>
      )}
    </div>
  );
}

const inputClass = "min-w-0 flex-1 border-0 bg-transparent py-[13px] text-[15.5px] outline-none";
const mailIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const lockIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
const userIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

function PasswordInput(props: React.InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  const [show, setShow] = useState(false);
  return (
    <>
      <input {...props} type={show ? "text" : "password"} className={inputClass} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
        className="cursor-pointer p-1 text-[#8A968B]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {show && <path d="m3 3 18 18" />}
        </svg>
      </button>
    </>
  );
}

function SubmitButton({ label, busy }: { label: string; busy: boolean }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="bg-green flex w-full cursor-pointer items-center justify-between rounded-full px-5 py-[15px] text-base font-semibold text-white transition-[transform,translate,scale,rotate,box-shadow] hover:-translate-y-px hover:shadow-[0_14px_30px_-14px_rgba(11,82,36,0.8)] disabled:pointer-events-none"
    >
      <span>{busy ? `${label}…` : label}</span>
      <Arrow />
    </button>
  );
}

function SwitchLine({
  text,
  label,
  onClick,
}: {
  text: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <p className="auth-switch text-muted mt-[18px] hidden text-center text-[14.5px]">
      {text}{" "}
      <button
        type="button"
        onClick={onClick}
        className="text-green cursor-pointer font-bold underline decoration-[#EDAC26] underline-offset-4"
      >
        {label}
      </button>
    </p>
  );
}

function Pics({ images, badge }: { images: string[]; badge: string }) {
  return (
    <div className="flex items-center">
      {images.map((src, i) => (
        <span
          key={src}
          className={cn(
            "border-green relative size-[50px] overflow-hidden rounded-full border-[3px]",
            i > 0 && "-ml-3",
          )}
        >
          <Image src={src} alt="" fill sizes="50px" className="object-cover" />
        </span>
      ))}
      <em className="bg-yellow -ml-3 flex size-[50px] items-center justify-center rounded-full border-[3px] border-[#0B5224] text-[13.5px] font-bold text-[#0B2A14] not-italic">
        {badge}
      </em>
    </div>
  );
}

function OverlayMessage({
  className,
  images,
  badge,
  title,
  text,
  action,
  onClick,
}: {
  className: string;
  images: string[];
  badge: string;
  title: string;
  text: string;
  action: string;
  onClick: () => void;
}) {
  return (
    <div className={cn("auth-msg", className)}>
      <Pics images={images} badge={badge} />
      <h2 className="mt-[22px] mb-0 text-[clamp(28px,3vw,38px)] leading-[1.08] font-semibold tracking-[-0.03em]">
        {title}
      </h2>
      <p className="mt-3 mb-[26px] max-w-[360px] text-base leading-[1.6] text-[#CFDDCB]">{text}</p>
      <button
        type="button"
        onClick={onClick}
        className="auth-gh hover:bg-yellow hover:border-yellow flex cursor-pointer items-center gap-2 self-start rounded-full border-[1.5px] border-white/70 bg-white/10 px-[22px] py-[13px] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:text-[#0B2A14]"
      >
        {action} <Arrow />
      </button>
    </div>
  );
}

function LoginForm({
  onDone,
  onSwitch,
}: {
  onDone: (w: Workspace[]) => void;
  onSwitch: () => void;
}) {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });
  const submit = handleSubmit(async (values) => onDone((await authApi.logIn(values)).workspaces));
  return (
    <form onSubmit={submit} noValidate aria-labelledby="h-in" className="auth-pane in">
      <div className="w-full max-w-[380px]">
        <h1
          id="h-in"
          className="text-green m-0 text-[clamp(30px,3.2vw,40px)] leading-[1.05] font-semibold tracking-[-0.035em]"
        >
          Welcome back
        </h1>
        <p className="text-muted mt-2.5 mb-6 text-[15.5px] leading-[1.55]">
          Log in to your Cavaliers OS account for your personal and organisation workspaces
        </p>
        <AuthField
          id="li-email"
          label="Email address"
          icon={mailIcon}
          error={errors.email?.message}
        >
          <input
            id="li-email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            className={inputClass}
            {...register("email")}
          />
        </AuthField>
        <AuthField id="li-pw" label="Password" icon={lockIcon} error={errors.password?.message}>
          <PasswordInput
            id="li-pw"
            placeholder="Your password"
            autoComplete="current-password"
            {...register("password")}
          />
        </AuthField>
        <div className="mt-0.5 mb-5 flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[#3B4A3D]">
            <input type="checkbox" className="accent-green size-4" {...register("remember")} />{" "}
            Remember me
          </label>
          <Link href="/contact" className="text-green font-semibold">
            Forgot password?
          </Link>
        </div>
        <SubmitButton label="Log In" busy={isSubmitting} />
        <div className="before:bg-line after:bg-line my-5 flex items-center gap-3 text-[13px] text-[#8A968B] before:h-px before:flex-1 before:content-[''] after:h-px after:flex-1 after:content-['']">
          <span>or continue with</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {["Google", "LinkedIn"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => toast(`${p} sign-in is not connected yet`)}
              className="border-line hover:border-green cursor-pointer rounded-[14px] border-[1.5px] bg-white p-[11px] text-[14.5px] font-semibold transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
        <SwitchLine text="New here?" label="Create an account" onClick={onSwitch} />
      </div>
    </form>
  );
}

function SignUpForm({
  onDone,
  onSwitch,
}: {
  onDone: (w: Workspace[]) => void;
  onSwitch: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { accountType: "talent", name: "", email: "", password: "" },
  });
  const submit = handleSubmit(async (values) => onDone((await authApi.signUp(values)).workspaces));
  const segSpan =
    "text-muted flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-center text-[13.5px] font-semibold transition-colors";
  return (
    <form onSubmit={submit} noValidate aria-labelledby="h-up" className="auth-pane up">
      <div className="w-full max-w-[380px]">
        <h1
          id="h-up"
          className="text-green m-0 text-[clamp(30px,3.2vw,40px)] leading-[1.05] font-semibold tracking-[-0.035em]"
        >
          Create your account
        </h1>
        <p className="text-muted mt-2.5 mb-6 text-[15.5px] leading-[1.55]">
          One account for your career, opportunities and any organisation workspaces you join later
        </p>
        <div
          role="radiogroup"
          aria-label="Account type"
          className="auth-seg mb-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F4F1E4] p-[5px]"
        >
          {(
            [
              ["talent", "Talent / Professional"],
              ["org", "Employer"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="relative">
              <input
                type="radio"
                value={value}
                className="absolute opacity-0"
                {...register("accountType")}
              />
              <span className={segSpan}>{label}</span>
            </label>
          ))}
        </div>
        <AuthField id="su-name" label="Full name" icon={userIcon} error={errors.name?.message}>
          <input
            id="su-name"
            type="text"
            placeholder="Amina Bello"
            autoComplete="name"
            className={inputClass}
            {...register("name")}
          />
        </AuthField>
        <AuthField
          id="su-email"
          label="Email address"
          icon={mailIcon}
          error={errors.email?.message}
        >
          <input
            id="su-email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            className={inputClass}
            {...register("email")}
          />
        </AuthField>
        <AuthField id="su-pw" label="Password" icon={lockIcon} error={errors.password?.message}>
          <PasswordInput
            id="su-pw"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            {...register("password")}
          />
        </AuthField>
        <SubmitButton label="Create Account" busy={isSubmitting} />
        <p className="mt-3 text-center text-[12.5px] text-[#8A968B]">
          By creating an account you agree to our{" "}
          <Link href="/terms" className="text-green font-semibold">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-green font-semibold">
            Privacy Policy
          </Link>
          .
        </p>
        <SwitchLine text="Already have an account?" label="Log in" onClick={onSwitch} />
      </div>
    </form>
  );
}

// Log in and sign up on one card; a green panel slides between the two forms
export const AuthCard = () => {
  const [mode, setMode] = useState<Mode>("in");
  const [moving, setMoving] = useState(false);
  const [workspaces, setWorkspaces] = useState<Workspace[] | null>(null);

  // Links to /login#signup open on the sign-up side
  useEffect(() => {
    const show = () => {
      if (window.location.hash === "#signup") setMode("up");
    };
    const frame = window.requestAnimationFrame(show);
    window.addEventListener("hashchange", show);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", show);
    };
  }, []);

  function go(next: Mode) {
    if (next === mode) return;
    setMoving(true);
    setMode(next);
    window.setTimeout(() => setMoving(false), 1000);
  }

  return (
    <>
      <div className={cn("auth-card", mode === "up" && "su", moving && "mv")}>
        <LoginForm onDone={setWorkspaces} onSwitch={() => go("up")} />
        <SignUpForm onDone={setWorkspaces} onSwitch={() => go("in")} />
        <div className="auth-ov" aria-hidden={false}>
          <div className="auth-ovb">
            <span className="o1" />
            <span className="o2" />
            <OverlayMessage
              className="m-in"
              images={[
                "/assets/images/people/p1.jpg",
                "/assets/images/people/p2.jpg",
                "/assets/images/people/p3.jpg",
              ]}
              badge="+12k"
              title="New to Cavaliers OS?"
              text="Create one account to find work, build your career, or hire vetted talent across Africa and global markets."
              action="Create an account"
              onClick={() => go("up")}
            />
            <OverlayMessage
              className="m-up"
              images={[
                "/assets/images/people/p6.jpg",
                "/assets/images/people/p5.jpg",
                "/assets/images/people/t1.jpg",
              ]}
              badge="✓"
              title="Already one of us?"
              text="Log in to pick up where you left off: your jobs, proposals, contracts and workspaces."
              action="Log in"
              onClick={() => go("in")}
            />
          </div>
        </div>
      </div>
      <Modal
        open={workspaces !== null}
        onOpenChange={(o) => !o && setWorkspaces(null)}
        title="Choose a workspace"
      >
        <div className="grid gap-2">
          {workspaces?.map((w) => (
            <Link
              key={w.id}
              href={w.href}
              className="border-line hover:border-green hover:bg-cream grid grid-cols-[auto_1fr] items-center gap-x-3 rounded-[14px] border p-3 transition-colors"
            >
              <span
                className="row-span-2 flex size-10 items-center justify-center rounded-xl font-bold text-white"
                style={{ background: w.color }}
              >
                {w.name[0]}
              </span>
              <b className="text-green">{w.name}</b>
              <small className="text-muted">{w.role}</small>
            </Link>
          ))}
        </div>
        <Link
          href="/get-started"
          className="text-green mt-2.5 block rounded-[14px] border-[1.5px] border-dashed border-[#C9D6C3] p-[11px] text-center text-sm font-semibold"
        >
          + Create Organisation
        </Link>
        <p className="mt-2.5 mb-0 text-center text-[12.5px] text-[#8A968B]">
          Illustrative example of the workspace switcher.
        </p>
      </Modal>
    </>
  );
};
