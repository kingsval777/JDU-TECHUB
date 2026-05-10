import React, { createContext, useContext, useEffect, useState } from "react";
import { UserProfile } from "../types";
import { PiService } from "../services/piService";

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initPi = async () => {
      // Hard fallback: Force loading false after 7 seconds if not finished
      const fallbackTimer = setTimeout(() => {
        console.warn("Auth initialization timed out, forcing loading false.");
        setLoading(false);
      }, 7000);

      try {
        const initialized = await PiService.init();
        if (initialized) {
          // Try to auto-signin if session exists
          const savedUser = localStorage.getItem("pi_user");
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          } else {
            // Rule: Automatically trigger Pi authentication when app loads
            await signIn();
          }
        }
      } catch (e) {
        console.error("Pi init or auth failed, continuing without Pi...", e);
      } finally {
        clearTimeout(fallbackTimer);
        setLoading(false); // ALWAYS stop loading
      }
    };

    initPi();
  }, []);

  const signIn = async () => {
    setLoading(true);
    const profile = await PiService.authenticate();
    if (profile) {
      setUser(profile);
      localStorage.setItem("pi_user", JSON.stringify(profile));
    }
    setLoading(false);
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem("pi_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
