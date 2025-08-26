import { TanstackDevtools } from "@tanstack/react-devtools";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "@/providers/theme-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export const Route = createFileRoute("/_layout")({
  beforeLoad: () => ({ queryClient }),
  component: RouteComponent,
  ssr: false,
});

function RouteComponent() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="flex items-center justify-between p-4 border-b">
        <Button asChild>
          <Link to="/">Home</Link>
        </Button>

        <ModeToggle />
      </div>

      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>

      <TanstackDevtools
        config={{
          position: "bottom-left",
        }}
        plugins={[
          {
            name: "Tanstack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </ThemeProvider>
  );
}
