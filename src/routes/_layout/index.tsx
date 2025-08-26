import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_layout/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex gap-2 flex-wrap p-4">
      <Button asChild>
        <Link to="/with-ssr">With SSR</Link>
      </Button>

      <Button asChild>
        <Link to="/no-ssr">Without SSR</Link>
      </Button>
    </div>
  );
}
