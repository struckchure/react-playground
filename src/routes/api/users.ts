import { createServerFileRoute } from "@tanstack/react-start/server";

export const ServerRoute = createServerFileRoute("/api/users").methods({
  GET: async () => {
    return [{ id: 1, name: "Steve Rogers" }];
  },
});
