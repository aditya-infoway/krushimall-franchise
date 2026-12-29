import { useEffect } from "react";
import { setSession } from "@/utils/jwt";

export default function AuthCallback() {
  useEffect(() => {
    const token = new URLSearchParams(window.location.hash.slice(1)).get(
      "token",
    );

    if (!token) {
      window.location.replace(`${import.meta.env.BASE_URL}login`);
      return;
    }

    setSession(token);
    window.location.replace(`${import.meta.env.BASE_URL}select-company`);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center">
      Signing in...
    </div>
  );
}
