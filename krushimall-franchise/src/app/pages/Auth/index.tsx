import { useEffect } from "react";

const ADMIN_LOGIN_URL =
  (import.meta.env.VITE_ADMIN_LOGIN_URL as string | undefined) ||
  (import.meta.env.DEV
    ? "http://localhost:5173/krushimall-admin/login" // local
    : `${window.location.origin}/krushimall-admin/login`); // live server

export default function SignIn() {
  useEffect(() => {
    window.location.replace(ADMIN_LOGIN_URL);
  }, []);

  return null;
}
