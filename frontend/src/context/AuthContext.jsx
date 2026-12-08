import { createContext, useContext, useMemo } from "react";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
  const value = useMemo(() => ({ isAuthenticated: false }), []);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé dans AuthProvider");
  return context;
}
