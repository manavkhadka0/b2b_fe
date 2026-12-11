import type { Metadata } from "next";
import Link from "next/link";
import { DeleteAccount } from "@/components/auth/delete-account";

export const metadata: Metadata = {
  title: "Delete Account | BiratBazar",
  description: "Sign in to delete your BiratBazar account from the app or website.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage({ searchParams }: { searchParams: { deleted?: string } }) {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href="/" className="text-sm text-blue-700 hover:underline"> Back to BiratBazar</Link>
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">Account deletion</h1>
          {searchParams.deleted === "1" ? (
            <p role="status" className="py-4 text-green-700">Your account has been deleted. You have been signed out.</p>
          ) : <DeleteAccount />}
        </div>
      </div>
    </main>
  );
}
