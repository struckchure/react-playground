import { createFileRoute } from "@tanstack/react-router";

import { listUsers } from "@/services/user";

export const Route = createFileRoute("/_layout/no-ssr")({
  component: RouteComponent,
  loader: async () => ({ users: await listUsers() }),
  pendingComponent: () => <p>loading ...</p>,
});

function RouteComponent() {
  const { users } = Route.useLoaderData();

  return (
    <div className="p-4 gap-4 flex flex-wrap">
      {users?.map((user, idx) => (
        <pre key={idx} className="text-sm p-2 rounded bg-gray-800">
          {JSON.stringify(user, null, 2)}
        </pre>
      ))}
    </div>
  );
}
