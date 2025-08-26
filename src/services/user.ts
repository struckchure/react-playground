import ky from "ky";

import type { User } from "@/types/user";

export const listUsers = async () =>
  await ky.get<User[]>("https://jsonplaceholder.typicode.com/users").json();
