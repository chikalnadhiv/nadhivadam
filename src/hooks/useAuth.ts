"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

// Mock user definition for local developer testing when Supabase is not configured
export interface MockUser {
  id: string;
  email: string;
  user_metadata: {
    full_name?: string;
    username?: string;
  };
}

export function useAuth() {
  const [user, setUser] = useState<User | MockUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. If Supabase is configured, use official auth listeners
    if (supabase) {
      // Get current active session
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });

      // Listen for auth state changes
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setUser(session?.user ?? null);
          setLoading(false);
        }
      );

      return () => {
        subscription.unsubscribe();
      };
    }

    // 2. Fallback: Mock Auth via localStorage when Supabase is not configured
    const checkLocalAuth = () => {
      const isAuth = localStorage.getItem("nadhiv_portfolio_auth") === "true";
      const storedUsername = localStorage.getItem("nadhiv_admin_username") || "admin";
      if (isAuth) {
        setUser({
          id: "local-admin-uuid",
          email: `${storedUsername}@nadhiv.dev`,
          user_metadata: {
            full_name: "Local Portfolio Administrator",
            username: storedUsername,
          },
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkLocalAuth();

    // Custom event listener to react to login/logout changes inside the same tab
    window.addEventListener("local-auth-change", checkLocalAuth);
    return () => {
      window.removeEventListener("local-auth-change", checkLocalAuth);
    };
  }, []);

  const signIn = async (usernameInput: string, passwordInput: string) => {
    setLoading(true);
    try {
      if (!supabase) {
        // Mock local sign-in
        await new Promise((resolve) => setTimeout(resolve, 600)); // simulates network delay
        const validUsername = localStorage.getItem("nadhiv_admin_username") || "admin";
        const validPassword = localStorage.getItem("nadhiv_admin_password") || "password";

        const isUserMatch =
          usernameInput.trim().toLowerCase() === validUsername.trim().toLowerCase() ||
          usernameInput.trim().toLowerCase() === "admin@nadhiv.dev";

        if (isUserMatch && passwordInput === validPassword) {
          localStorage.setItem("nadhiv_portfolio_auth", "true");
          window.dispatchEvent(new Event("local-auth-change"));
          return { error: null };
        } else {
          return {
            error: {
              message: `Invalid username or password. Default username is '${validUsername}' and password is '${validPassword}'.`,
            },
          };
        }
      }

      // Live Supabase sign-in (supports email or email mapped from username)
      const email = usernameInput.includes("@")
        ? usernameInput
        : `${usernameInput}@nadhiv.dev`;
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: passwordInput,
      });
      return { data, error };
    } finally {
      setLoading(false);
    }
  };

  const updateCredentials = async (newUsername: string, newPassword?: string) => {
    try {
      if (newUsername) {
        localStorage.setItem("nadhiv_admin_username", newUsername.trim());
      }
      if (newPassword) {
        localStorage.setItem("nadhiv_admin_password", newPassword);
      }

      if (supabase && newPassword) {
        const { error } = await supabase.auth.updateUser({
          password: newPassword,
        });
        if (error) return { error };
      }

      window.dispatchEvent(new Event("local-auth-change"));
      return { error: null };
    } catch (err: any) {
      return { error: err };
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      if (!supabase) {
        localStorage.removeItem("nadhiv_portfolio_auth");
        window.dispatchEvent(new Event("local-auth-change"));
        setUser(null);
        return { error: null };
      }

      const { error } = await supabase.auth.signOut();
      return { error };
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    signIn,
    signOut,
    updateCredentials,
    isMocked: !supabase,
  };
}

