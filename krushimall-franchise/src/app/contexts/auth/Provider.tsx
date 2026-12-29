// Import Dependencies
import { useEffect, useReducer, ReactNode } from "react";
import { toast } from "sonner";

// Local Imports
import axios from "@/utils/axios";
import { isTokenValid, setSession, storage } from "@/utils/jwt";
import { AuthProvider as AuthContext, AuthContextType } from "./context";
import { User } from "@/@types/user";

// ----------------------------------------------------------------------

interface AuthAction {
  type: "INITIALIZE" | "LOGIN_REQUEST" | "LOGIN_SUCCESS" | "LOGIN_ERROR" | "LOGOUT";
  payload?: Partial<AuthContextType>;
}

const initialState: AuthContextType = {
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  errorMessage: null,
  user: null,
  login: async () => false,
  logout: async () => {},
};

const reducerHandlers: Record<
  AuthAction["type"],
  (state: AuthContextType, action: AuthAction) => AuthContextType
> = {
  INITIALIZE: (state, action) => ({
    ...state,
    isAuthenticated: action.payload?.isAuthenticated ?? false,
    isInitialized: true,
    user: action.payload?.user ?? null,
  }),
  LOGIN_REQUEST: (state) => ({ ...state, isLoading: true, errorMessage: null }),
  LOGIN_SUCCESS: (state, action) => ({
    ...state,
    isAuthenticated: true,
    isLoading: false,
    user: action.payload?.user ?? null,
  }),
  LOGIN_ERROR: (state, action) => ({
    ...state,
    errorMessage: action.payload?.errorMessage ?? "An error occurred",
    isLoading: false,
  }),
  LOGOUT: (state) => ({ ...state, isAuthenticated: false, user: null }),
};

const reducer = (state: AuthContextType, action: AuthAction): AuthContextType => {
  const handler = reducerHandlers[action.type];
  return handler ? handler(state, action) : state;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const signedOut = () => {
      setSession(null);
      dispatch({ type: "INITIALIZE", payload: { isAuthenticated: false, user: null } });
    };

    const init = async () => {
      try {
        const authToken = storage.getItem("franchiseAuthToken");
        if (!authToken || !isTokenValid(authToken)) return signedOut();

        setSession(authToken);
        const response = await axios.get<{ user: User }>("/franchise/me");

        dispatch({
          type: "INITIALIZE",
          payload: { isAuthenticated: true, user: response.data.user },
        });
      } catch (err) {
        console.error(err);
        signedOut();
      }
    };

    init();
  }, []);

  const login = async (credentials: { email: string; password: string }): Promise<boolean> => {
    dispatch({ type: "LOGIN_REQUEST" });

    try {
      const response = await axios.post<{ token: string; user: User }>(
        "/franchise/login",
        credentials,
      );
      const { token, user } = response.data;

      setSession(token);
      dispatch({ type: "LOGIN_SUCCESS", payload: { user } });
      return true;
    } catch (err: any) {
      const msg = err?.message || "Login failed. Please try again.";
      dispatch({ type: "LOGIN_ERROR", payload: { errorMessage: msg } });
      toast.error(msg);
      return false;
    }
  };

  const logout = async () => {
    setSession(null);
    dispatch({ type: "LOGOUT" });
  };

  if (!children) {
    return null;
  }

  return <AuthContext value={{ ...state, login, logout }}>{children}</AuthContext>;
}