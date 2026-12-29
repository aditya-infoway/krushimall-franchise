// import { Capacitor } from "@capacitor/core";
// import { jwtDecode } from "jwt-decode";
// import axiosInstance from "@/utils/axios";

// const storage = Capacitor.isNativePlatform() ? localStorage : localStorage;

// const LOGIN_PATH = "/login"; // apne actual vendor panel route se replace kar de

// interface TokenPayload {
//   vendorId: number;
//   userId: number;
//   email: string;
//   role: "vendor";
//   exp?: number;
// }

// const isTokenValid = (authToken: string): boolean => {
//   try {
//     const decoded: TokenPayload = jwtDecode(authToken);

//     if (!decoded.exp) {
//       console.error("Token does not contain an expiration time.");
//       return false;
//     }

//     const currentTime = Date.now() / 1000;

//     return decoded.exp > currentTime;
//   } catch (err) {
//     console.error("Failed to decode token:", err);
//     return false;
//   }
// };

// const decodeToken = (authToken: string): TokenPayload | null => {
//   try {
//     return jwtDecode<TokenPayload>(authToken);
//   } catch (err) {
//     console.error("Failed to decode token:", err);
//     return null;
//   }
// };

// const setSession = (authToken?: string | null): void => {
//   if (typeof authToken === "string" && authToken.trim() !== "") {
//     storage.setItem("authToken", authToken);

//     axiosInstance.defaults.headers.common.Authorization = `Bearer ${authToken}`;
//   } else {
//     storage.removeItem("authToken");

//     delete axiosInstance.defaults.headers.common.Authorization;
//   }
// };

// // Check token before request
// axiosInstance.interceptors.request.use((config) => {
//   const authToken = storage.getItem("authToken");

//   if (authToken && !isTokenValid(authToken)) {
//     storage.removeItem("authToken");

//     delete axiosInstance.defaults.headers.common.Authorization;

//     window.location.href = LOGIN_PATH;

//     return Promise.reject(new Error("Session expired"));
//   }

//   return config;
// });

// // Handle 401
// axiosInstance.interceptors.response.use(
//   (response) => response,

//   (error) => {
//     if (error.response?.status === 401) {
//       setSession(null);

//       window.location.href = LOGIN_PATH;
//     }

//     return Promise.reject(error);
//   },
// );

// export { isTokenValid, decodeToken, setSession, storage, LOGIN_PATH };

import { jwtDecode } from "jwt-decode";
import axiosInstance from "@/utils/axios";

const storage = localStorage;

// own key, so it never overwrites the superadmin token on the same domain
const TOKEN_KEY = "franchiseAuthToken";

const LOGIN_PATH = `${import.meta.env.BASE_URL}login`;

interface TokenPayload {
  id: number;
  email: string;
  name: string;
  role: "Franchise";
  exp?: number;
}

const decodeToken = (authToken: string): TokenPayload | null => {
  try {
    return jwtDecode<TokenPayload>(authToken);
  } catch (err) {
    console.error("Failed to decode token:", err);
    return null;
  }
};

const isTokenValid = (authToken: string): boolean => {
  const exp = decodeToken(authToken)?.exp;
  return !!exp && exp > Date.now() / 1000;
};

const setSession = (authToken?: string | null): void => {
  if (typeof authToken === "string" && authToken.trim() !== "") {
    storage.setItem(TOKEN_KEY, authToken);
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${authToken}`;
  } else {
    storage.removeItem(TOKEN_KEY);
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

// Check token before request
axiosInstance.interceptors.request.use((config) => {
  const authToken = storage.getItem(TOKEN_KEY);

  if (authToken && !isTokenValid(authToken)) {
    setSession(null);
    window.location.href = LOGIN_PATH;
    return Promise.reject(new Error("Session expired"));
  }

  return config;
});

export { isTokenValid, decodeToken, setSession, storage, LOGIN_PATH };
