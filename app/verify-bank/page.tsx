import type { Metadata } from "next";
import React, { Suspense } from "react";
import BankVerificationForm from "@/components/bank-verification/BankVerificationForm";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Verify Your Identity",
  description:
    "Verify your identity with your PAN to complete your Bluepine Loans application.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/verify-bank" },
};

export default function VerifyBankPage() {
  return (
    <div className="min-h-screen bg-white text-ink font-sans antialiased">
      <Container className="py-12 sm:py-20">
        <Suspense
          fallback={
            <div className="min-h-[480px] rounded-2xl border border-line" />
          }
        >
          <BankVerificationForm mode="verify" />
        </Suspense>
      </Container>
    </div>
  );
}
