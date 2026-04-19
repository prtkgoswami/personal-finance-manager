"use client";
import { supabase } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const EmailVerificationPage = () => {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // 1. Set up the interval
    const interval = setInterval(async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // 2. Check if email_confirmed_at exists (this is the Supabase flag)
      if (user?.email_confirmed_at) {
        setIsVerified(true);
        clearInterval(interval); // Stop polling
        router.push("/login?verified=true"); // Redirect
      }
    }, 3000); // Poll every 3 seconds

    // 3. Cleanup
    return () => clearInterval(interval);
  }, [router]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-5 px-5">
        <h3 className="text-3xl uppercase font-mono font-semibold text-foreground text-shadow-xl text-shadow-secondary">
          Summit
        </h3>
      </header>
      <main className="flex-1 p-5 flex flex-col justify-center items-center">
        <div className="-translate-y-12 flex flex-col gap-8 items-center">
          <h2 className="text-4xl uppercase text-secondary">Almost there</h2>
          <h4 className="text-lg w-full md:w-1/2 text-center leading-relaxed text-foreground">
            Your account is ready. To ensure the security of your financial
            data, please verify your email address. Once confirmed, you’ll have
            full access to your dashboard and tracking tools.
          </h4>
          {isVerified ? (
            <h3 className="text-xl text-secondary font-mono mt-5">
              Status: Email Verified. Redirecting to Login.
            </h3>
          ) : (
            <h3 className="text-xl text-primary font-mono mt-5">
              Status: Email Verification Pending
            </h3>
          )}
          {isVerified && (
            <p>
              If you are not redirected to login page,{" "}
              <Link href="/login">click here</Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default EmailVerificationPage;
