import React, { createContext, useContext, useState } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  signOut: () => void;
  signIn: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: true,
  signOut: () => {},
  signIn: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const signOut = () => setIsLoggedIn(false);
  const signIn = () => setIsLoggedIn(true);

  return (
    <AuthContext.Provider value={{ isLoggedIn, signOut, signIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
