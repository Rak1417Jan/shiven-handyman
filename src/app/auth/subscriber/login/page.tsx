"use client";

import { useRouter } from "next/navigation";

export default function SubscriberLoginPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-4xl gap-10 rounded-2xl border bg-card p-6 shadow-sm md:grid-cols-[1.1fr,0.9fr] md:p-10">
        <div className="space-y-4">
          <p className="inline-flex rounded-full bg-muted px-2 py-1 text-[11px] font-medium text-primary">
            Handyman / Service Provider
          </p>
          <h1 className="font-heading text-2xl font-semibold">
            Log in to your handyman dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Access your bookings, service requests, portfolio, availability, and earnings in
            one place. This screen is static and ready for future auth integration.
          </p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• View new, open, and completed jobs.</li>
            <li>• Track payouts and performance reports.</li>
            <li>• Respond to customer reviews and messages.</li>
          </ul>
        </div>
        <div>
          <form className="space-y-4">
            <div className="space-y-1 text-sm">
              <label className="font-medium">Business Mobile or Email</label>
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
              <a href="/auth/subscriber/forgot-password" className="font-medium">
                Forgot password?
              </a>
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground"
              onClick={() => router.push("/subscriber/dashboard")}
            >
              Continue to dashboard
            </button>
            <p className="text-center text-xs text-muted-foreground">
              New to the platform?{" "}
              <a
                href="/auth/subscriber/register"
                className="font-semibold text-primary hover:underline"
              >
                Become a partner
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

