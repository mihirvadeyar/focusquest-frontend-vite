import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

// 1️⃣ Define the type for the context value
type AuthContextType = {
  token: string | null;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
};

// 2️⃣ Create the context with default value undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3️⃣ Props type for the provider
type AuthProviderProps = {
  children: ReactNode;
};

// 4️⃣ AuthProvider component
export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(null);

  // Initialize token from localStorage OR URL params
  useEffect(() => {
    const isClient = typeof window !== "undefined";
    if (!isClient) return;

    // First check localStorage
    const storedToken = localStorage.getItem("token");
    
    // Then check URL params (for OAuth callback)
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (urlToken) {
      // URL token takes precedence (fresh login)
      setToken(urlToken);
      
      // Clean up URL - remove token param
      const url = new URL(window.location.href);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.pathname + url.search);
    } else if (storedToken) {
      // Use stored token if no URL token
      setToken(storedToken);
    }
  }, []);

  // Keep localStorage in sync with token
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  return <AuthContext.Provider value={{ token, setToken }}>{children}</AuthContext.Provider>;
}

// 5️⃣ Custom hook for easy usage
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}