import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import API from "../api/axiosInstance";

export interface AuthUser {
  id: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

interface AuthResponse {
  success: boolean;
  token: string;
}

interface MeResponse {
  success: boolean;
  user: AuthUser;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );
  const [loading, setLoading] = useState(true);

  const logout = useCallback((): void => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;

    const verifyStoredSession = async (): Promise<void> => {
      const storedToken = localStorage.getItem("token");
      if (!storedToken) {
        if (active) {
          setUser(null);
          setToken(null);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await API.get<MeResponse>("/me");
        if (active) setUser(response.data.user);
      } catch {
        if (active) logout();
      } finally {
        if (active) setLoading(false);
      }
    };

    void verifyStoredSession();
    return () => {
      active = false;
    };
  }, [logout]);

  useEffect(() => {
    const handleUnauthorized = (): void => {
      setToken(null);
      setUser(null);
      setLoading(false);
    };
    window.addEventListener("ticketflow:unauthorized", handleUnauthorized);
    return () => {
      window.removeEventListener("ticketflow:unauthorized", handleUnauthorized);
    };
  }, []);

  const authenticate = async (
    endpoint: "/login" | "/register",
    username: string,
    password: string,
  ): Promise<void> => {
    setLoading(true);
    try {
      const response = await API.post<AuthResponse>(endpoint, {
        username: username.trim(),
        password,
      });
      localStorage.setItem("token", response.data.token);
      setToken(response.data.token);
      const meResponse = await API.get<MeResponse>("/me");
      setUser(meResponse.data.user);
    } finally {
      setLoading(false);
    }
  };

  const login = (username: string, password: string): Promise<void> =>
    authenticate("/login", username, password);

  const register = (username: string, password: string): Promise<void> =>
    authenticate("/register", username, password);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
};
