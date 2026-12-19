import type { Metadata } from "next";
import React, { Suspense } from "react";
import BankVerificationForm from "@/components/bank-verification/BankVerificationForm";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Re-verify Your Identity",
  description:
    "Re-enter your PAN to complete identity verification for your Bluepine Loans application.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/reconnect-bank-verification" },
};

export default function ReconnectBankPage() {
  return (
    <div className="min-h-screen bg-white text-ink font-sans antialiased">
      <Container className="py-12 sm:py-20">
        <Suspense
          fallback={
            <div className="min-h-[480px] rounded-2xl border border-line" />
          }
        >
          <BankVerificationForm mode="reconnect" />
        </Suspense>
      </Container>
    </div>
  );
}
