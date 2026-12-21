import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import Apis, { TOKEN_KEY, endpoints } from "../configs/Apis";

const GUEST_KEY = "astra.guest";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(() => !localStorage.getItem(TOKEN_KEY));
  const [guest, setGuest] = useState(() => localStorage.getItem(GUEST_KEY) === "1");

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return undefined;
    let alive = true;
    Apis.get(endpoints.me)
      .then((res) => alive && setUser(res.data.user))
      .catch((err) => {
        if (err.response?.status === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  const start = useCallback((data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.removeItem(GUEST_KEY);
    setGuest(false);
    setUser(data.user);
    return data;
  }, []);

  const login = useCallback(
    async (loginValue, password) => {
      const res = await Apis.post(endpoints.login, { login: loginValue, password, locale: i18n.language });
      return start(res.data);
    },
    [i18n.language, start],
  );

  const register = useCallback(
    async (values) => {
      const res = await Apis.post(endpoints.register, { ...values, locale: i18n.language });
      return start(res.data);
    },
    [i18n.language, start],
  );

  const logout = useCallback(async () => {
    await Apis.delete(endpoints.logout).catch(() => null);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const continueAsGuest = useCallback(() => {
    localStorage.setItem(GUEST_KEY, "1");
    setGuest(true);
  }, []);

  const value = useMemo(
    () => ({ user, ready, guest: guest && !user, login, register, logout, continueAsGuest }),
    [user, ready, guest, login, register, logout, continueAsGuest],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
