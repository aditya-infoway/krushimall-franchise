import { RouteObject } from "react-router";

const publicRoutes: RouteObject = {
  id: "public",
  children: [
    {
      // token handoff from the admin app
      path: "auth-callback",
      lazy: async () => ({
        Component: (await import("@/app/pages/Auth/AuthCallback")).default,
      }),
    },
  ],
};

export { publicRoutes };