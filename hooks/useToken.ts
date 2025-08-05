import { useState } from "react";

export const tokenKey = "user_token_key";

export const getToken = () => {
  if (typeof window !== "undefined") return localStorage.getItem(tokenKey);
};

export const setToken = (token: string) => {
  if (typeof window !== "undefined")
    return localStorage.setItem(tokenKey, token);
};

export const removeToken = () => {
  if (typeof window !== "undefined") return localStorage.removeItem(tokenKey);
};

export const useToken = () => {
  const [token, setTokenState] = useState(getToken());

  const setTokenValue = (token: string) => {
    setToken(token);
    setTokenState(token);
  };
  const isAuthenticated = () => Boolean(getToken());

  return {
    token,
    setToken: setTokenValue,
    removeToken,
    isAuth: isAuthenticated,
  };
};
