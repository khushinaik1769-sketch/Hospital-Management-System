
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
} from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("hospital_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem("hospital_token")
  );

  const [loading, setLoading] = useState(true);

  const saveSession = useCallback((receivedToken, loggedUser) => {
    localStorage.setItem("hospital_token", receivedToken);
    setToken(receivedToken);

    if (loggedUser) {
      localStorage.setItem(
        "hospital_user",
        JSON.stringify(loggedUser)
      );
      setUser(loggedUser);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const verifyUser = async () => {
      const savedToken = localStorage.getItem("hospital_token");

      if (!savedToken) {
        if (active) setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        const data = response.data;

        const currentUser =
          data?.user ??
          data?.data?.user ??
          data?.data ??
          null;

        if (active && currentUser) {
          setUser(currentUser);
          localStorage.setItem(
            "hospital_user",
            JSON.stringify(currentUser)
          );
        }
      } catch (error) {
        console.error("Session verification failed:", error);

        if (active) {
          localStorage.removeItem("hospital_token");
          localStorage.removeItem("hospital_user");
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    verifyUser();

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const response = await loginUser({
      email: email.trim(),
      password,
    });

    const data = response.data;

    const receivedToken =
      data?.token ??
      data?.accessToken ??
      data?.data?.token;

    const loggedUser =
      data?.user ??
      data?.data?.user ??
      null;

    if (!receivedToken || !loggedUser) {
      throw new Error("Invalid login response. Token or user is missing.");
    }

    saveSession(receivedToken, loggedUser);

    return response;
  };

  const register = async (userData) => {
    return registerUser({
      ...userData,
      role: "patient",
    });
  };

  const logout = () => {
    localStorage.removeItem("hospital_token");
    localStorage.removeItem("hospital_user");

    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: Boolean(token && user),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
