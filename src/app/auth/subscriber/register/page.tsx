"use client";

import { useRouter } from "next/navigation";

export default function SubscriberRegisterPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-4xl gap-10 rounded-2xl border bg-card p-6 shadow-sm md:grid-cols-[1.1fr,0.9fr] md:p-10">
        <div className="space-y-4">
          <p className="inline-flex rounded-full bg-muted px-2 py-1 text-[11px] font-medium text-primary">
            Partner Sign Up
          </p>
          <h1 className="font-heading text-2xl font-semibold">
            Join as a handyman or service business
          </h1>
          <p className="text-sm text-muted-foreground">
            Create your business profile, add services and pricing, set availability, and start
            receiving verified service requests from customers.
          </p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• Showcase your portfolio and certifications.</li>
            <li>• Manage jobs, quotes, and schedules.</li>
            <li>• Track earnings and performance reports.</li>
          </ul>
        </div>
        <div>
          <form className="space-y-4">
            <div className="space-y-1 text-sm">
              <label className="font-medium">Business / Trade Name</label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="e.g., Rajesh Plumbing Services"
              />
            </div>
            <div className="space-y-1 text-sm">
              <label className="font-medium">Owner Name</label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="Contact person name"
              />
            </div>
            <div className="space-y-1 text-sm">
              <label className="font-medium">Mobile Number</label>
              <div className="flex gap-2">
                <span className="flex items-center rounded-lg border bg-muted px-2 text-xs">
                  +91
                </span>
                <input
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <label className="font-medium">Email (for invoices &amp; reports)</label>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="Business email"
              />
            </div>
            <div className="space-y-1 text-sm">
              <label className="font-medium">Password</label>
              <input
                type="password"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none"
                placeholder="Create a password"
              />
            </div>
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" className="mt-1 h-3.5 w-3.5 rounded border" />
              <p>
                I confirm that I am an authorized representative and agree to the{" "}
                <span className="font-medium">Handyman Partner Terms</span>.
              </p>
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground"
              onClick={() => router.push("/subscriber/dashboard")}
            >
              Register as partner
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Already a partner?{" "}
              <a
                href="/auth/subscriber/login"
                className="font-semibold text-primary hover:underline"
              >
                Log in
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

