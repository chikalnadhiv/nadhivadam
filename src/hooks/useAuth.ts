"use client";

import { useCallback, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  user_metadata: {
    full_name?: string;
    username?: string;
  };
}

export function useAuth() {
  const { data: session, isPending, refetch } = authClient.useSession();
  const [actionLoading, setActionLoading] = useState(false);

  const user: AuthUser | null = useMemo(
    () =>
      session?.user
        ? {
            id: session.user.id,
            email: session.user.email,
            name: session.user.name,
            user_metadata: {
              full_name: session.user.name,
              username: session.user.email.split("@")[0],
            },
          }
        : null,
    [session?.user?.id, session?.user?.email, session?.user?.name]
  );

  const signIn = useCallback(
    async (usernameInput: string, passwordInput: string) => {
      setActionLoading(true);
      try {
        const email = usernameInput.includes("@")
          ? usernameInput.trim()
          : `${usernameInput.trim()}@nadhiv.dev`;

        const { data, error } = await authClient.signIn.email({
          email,
          password: passwordInput,
        });

        if (error) {
          return {
            data: null,
            error: { message: error.message || "Invalid email or password." },
          };
        }

        await refetch();
        return { data, error: null };
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to sign in.";
        return { data: null, error: { message } };
      } finally {
        setActionLoading(false);
      }
    },
    [refetch]
  );

  const updateCredentials = useCallback(
    async (newUsername: string, newPassword?: string) => {
      try {
        if (newUsername.trim()) {
          const { error: nameError } = await authClient.updateUser({
            name: newUsername.trim(),
          });
          if (nameError) {
            return {
              error: {
                message: nameError.message || "Failed to update display name.",
              },
            };
          }
        }

        if (newPassword) {
          const res = await fetch("/api/admin/password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newPassword }),
          });
          if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            return {
              error: {
                message: body?.error || "Failed to update password.",
              },
            };
          }
        }

        await refetch();
        return { error: null };
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Error updating credentials.";
        return { error: { message } };
      }
    },
    [refetch]
  );

  const signOut = useCallback(async () => {
    setActionLoading(true);
    try {
      const { error } = await authClient.signOut();
      await refetch();
      if (error) {
        return { error: { message: error.message || "Failed to sign out." } };
      }
      return { error: null };
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to sign out.";
      return { error: { message } };
    } finally {
      setActionLoading(false);
    }
  }, [refetch]);

  return {
    user,
    loading: isPending || actionLoading,
    signIn,
    signOut,
    updateCredentials,
    isMocked: false,
  };
}
