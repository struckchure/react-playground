import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";

import { listUsers } from "@/services/user";

const listUsersFn = createServerFn().handler(listUsers);

export const Route = createFileRoute("/_layout/with-ssr")({
  ssr: "data-only",
  component: RouteComponent,
  loader: async () => ({ users: await listUsersFn() }),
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
