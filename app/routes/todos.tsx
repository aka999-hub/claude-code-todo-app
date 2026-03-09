import * as schema from "~/database/schema";
import { eq } from "drizzle-orm";

import type { Route } from "./+types/todos";
import { TodoList } from "../todos/todo-list";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Todo App" },
    { name: "description", content: "Manage your todos" },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const todos = await context.db.query.todos.findMany({
    orderBy: (todos, { desc }) => [desc(todos.createdAt)],
  });
  return { todos };
}

export async function action({ request, context }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "create") {
    const title = formData.get("title");
    if (typeof title !== "string" || !title.trim()) {
      return { error: "Title is required" };
    }
    await context.db.insert(schema.todos).values({ title: title.trim(), createdAt: new Date() });
    return { error: null };
  }

  if (intent === "toggle") {
    const id = Number(formData.get("id"));
    const completed = formData.get("completed") === "true";
    await context.db
      .update(schema.todos)
      .set({ completed: !completed })
      .where(eq(schema.todos.id, id));
    return { error: null };
  }

  if (intent === "delete") {
    const id = Number(formData.get("id"));
    await context.db.delete(schema.todos).where(eq(schema.todos.id, id));
    return { error: null };
  }

  return { error: "Unknown action" };
}

export default function Todos({ loaderData, actionData }: Route.ComponentProps) {
  return <TodoList todos={loaderData.todos} error={actionData?.error} />;
}
