import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../services/api/auth.api";
import { setAccessToken } from "../services/api/auth-token";

const AuthContext = createContext(undefined);
let sessionRestoreRequest;

const restoreSession = () => {
  if (!sessionRestoreRequest) {
    sessionRestoreRequest = authApi
      .refresh()
      .then(async (refreshResponse) => {
        const token = refreshResponse.data?.data?.accessToken;

        if (!token) {
          throw new Error("Le serveur n'a pas renvoyé de jeton d'accès.");
        }

        setAccessToken(token);
        const userResponse = await authApi.me();
        return userResponse.data?.data ?? null;
      })
      .finally(() => {
        sessionRestoreRequest = null;
      });
  }

  return sessionRestoreRequest;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    let active = true;

    const handleSessionExpired = () => {
      setAccessToken(null);
      setUser(null);
      setSessionError("Votre session a expiré. Veuillez vous reconnecter.");
    };

    window.addEventListener("auth:session-expired", handleSessionExpired);
    restoreSession()
      .then((restoredUser) => {
        if (active) {
          setUser(restoredUser);
        }
      })
      .catch((error) => {
        setAccessToken(null);
        if (active) {
          setUser(null);
          if (error.response?.status !== 401) {
            setSessionError(
              error.response?.data?.message ??
                error.message ??
                "Impossible de vérifier la session auprès du serveur."
            );
          }
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, []);

  const login = async (credentials) => {
    const response = await authApi.login(credentials);
    const token = response.data?.data?.accessToken;
    const authenticatedUser = response.data?.data?.user;

    if (!token || !authenticatedUser) {
      throw new Error("La réponse de connexion est incomplète.");
    }

    setAccessToken(token);
    setUser(authenticatedUser);
    setSessionError("");
    return authenticatedUser;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setAccessToken(null);
      setUser(null);
      setSessionError("");
    }
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    sessionError,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé dans AuthProvider");
  return context;
}
