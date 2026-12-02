import type { Metadata } from "next";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { DecorationsToggle } from "@/components/seasonal/decorations-toggle";
import { SantaHat } from "@/components/seasonal/santa-hat";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Σύνδεση",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--gold)/0.08),transparent_55%)]"
      />

      {/* Theme / decoration controls */}
      <div className="absolute right-4 top-4 z-20 flex items-center gap-1">
        <DecorationsToggle />
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Image
              src="/logo.png"
              alt="CB Automations"
              width={93}
              height={64}
              priority
              className="h-16 w-auto"
            />
            <SantaHat size={28} className="-left-3 -top-3" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            CB Automations
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Πύλη Πελατών</p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-lg sm:p-8">
          <h2 className="mb-1 text-lg font-medium">
            Σύνδεση στον λογαριασμό σας
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Εισάγετε τα στοιχεία πρόσβασης που σας έχουμε δώσει.
          </p>
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Χρειάζεστε βοήθεια με τη σύνδεση;{" "}
          <a
            href="mailto:info@cbautomations.gr"
            className="text-gold hover:underline"
          >
            Επικοινωνήστε μαζί μας
          </a>
        </p>
      </div>
    </main>
  );
}
