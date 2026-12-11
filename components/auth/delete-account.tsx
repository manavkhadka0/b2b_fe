"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { Loader2, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { authApi } from "@/api/auth";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogCancel,
} from "@/components/ui/alert-dialog";

export function DeleteAccount() {
  const { user, isLoading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);

  const handleDelete = async () => {
    if (!user || pending.current) return;
    pending.current = true;
    setDeleting(true);
    setError("");
    try {
      await authApi.deleteAccount(user.id);
    } catch (err) {
      const detail = isAxiosError(err) ? err.response?.data?.detail : undefined;
      setError(typeof detail === "string" ? detail : "Unable to delete your account. Please try again.");
      pending.current = false;
      setDeleting(false);
      return;
    }

    // The deletion has succeeded even if session cleanup encounters an error.
    setOpen(false);
    setDeleted(true);
    try {
      await logout();
    } finally {
      // A full navigation also clears cached account data and OAuth state.
      window.location.replace("/delete-account?deleted=1");
    }
  };

  if (deleted) {
    return <p role="status" className="py-6 text-green-700">Your account has been deleted.</p>;
  }

  return (
    <section className="space-y-5 py-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Delete your BiratBazar account</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          You can delete your BiratBazar account from this page or from the Delete account section in your profile.
          Sign in to the account you want to delete, choose Delete account, and confirm your choice.
        </p>
      </div>
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-900">
        Account deletion is permanent. You will lose access to your account and will be signed out after deletion.
        Only continue if you are sure you want to delete your account.
      </div>
      {isLoading ? (
        <p role="status" className="flex items-center gap-2 text-sm text-gray-600">
          <Loader2 className="h-4 w-4 animate-spin" /> Checking your account…
        </p>
      ) : user ? (
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Account: <strong>{user.email || user.username}</strong></p>
          <Button variant="destructive" onClick={() => { setError(""); setOpen(true); }}>
            <Trash2 className="mr-2 h-4 w-4" /> Delete account
          </Button>
        </div>
      ) : (
        <Button asChild>
          <Link href="/login?returnTo=%2Fdelete-account">Sign in to delete your account</Link>
        </Button>
      )}
      <AlertDialog open={open} onOpenChange={(value) => { if (!pending.current) setOpen(value); }}>
        <AlertDialogContent aria-busy={deleting}>
          <AlertDialogHeader>
            <AlertDialogTitle>Permanently delete your account?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete the account for {user?.email || user?.username}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
              {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {deleting ? "Deleting…" : "Yes, delete my account"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
