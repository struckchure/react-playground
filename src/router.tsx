import { createRouter as createTanStackRouter } from "@tanstack/react-router";
// import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";

import { routeTree } from "./routeTree.gen";
import "./styles.css";

// const queryClient = new QueryClient();

export function createRouter() {
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultSsr: false,
  });
  // setupRouterSsrQueryIntegration({
  //   router,
  //   queryClient,
  // });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
