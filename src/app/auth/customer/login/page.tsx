"use client";

import { useRouter } from "next/navigation";

export default function CustomerLoginPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-4xl gap-10 rounded-2xl border bg-card p-6 shadow-sm md:grid-cols-[1.1fr,0.9fr] md:p-10">
        <div className="space-y-4">
          <p className="inline-flex rounded-full bg-muted px-2 py-1 text-[11px] font-medium text-primary">
            Customer Access
          </p>
          <h1 className="font-heading text-2xl font-semibold">
            Log in to book trusted handymen
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your bookings, manage service requests, view history, and access your
            reports from one place. This is a static UI — wiring to real auth comes later.
          </p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• One account for all home services.</li>
            <li>• View open, pending, and past jobs.</li>
            <li>• Rate professionals and see your savings.</li>
          </ul>
        </div>
        <div>
          <form className="space-y-4">
            <div className="space-y-1 text-sm">
              <label className="font-medium">Mobile or Email</label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="Enter your registered mobile or email"
              />
            </div>
            <div className="space-y-1 text-sm">
              <label className="font-medium">Password</label>
              <input
                type="password"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="Enter your password"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border" />
                <span>Keep me signed in</span>
              </label>
              <a href="/auth/customer/forgot-password" className="font-medium">
                Forgot password?
              </a>
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground"
              onClick={() => router.push("/customer/home")}
            >
              Continue
            </button>
            <p className="text-center text-xs text-muted-foreground">
              New here?{" "}
              <a
                href="/auth/customer/register"
                className="font-semibold text-primary hover:underline"
              >
                Create a customer account
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

