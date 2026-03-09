import { Form, useNavigation } from "react-router";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
};

export function TodoList({
  todos,
  error,
}: {
  todos: Todo[];
  error?: string | null;
}) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="w-full max-w-lg px-4 space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100">
          Todo App
        </h1>

        <Form
          method="post"
          className="flex gap-2"
          onSubmit={(e) => {
            if (isSubmitting) e.preventDefault();
          }}
        >
          <input type="hidden" name="intent" value="create" />
          <input
            aria-label="New todo"
            name="title"
            placeholder="What needs to be done?"
            required
            className="flex-1 h-10 px-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 focus:ring-1 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-10 px-4 text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            Add
          </button>
        </Form>

        {error && (
          <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>
        )}

        {todos.length === 0 ? (
          <p className="text-center text-gray-400 dark:text-gray-500 py-8">
            No todos yet. Add one above!
          </p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              >
                <Form method="post">
                  <input type="hidden" name="intent" value="toggle" />
                  <input type="hidden" name="id" value={todo.id} />
                  <input
                    type="hidden"
                    name="completed"
                    value={String(todo.completed)}
                  />
                  <button
                    type="submit"
                    aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${
                      todo.completed
                        ? "bg-green-500 border-green-500"
                        : "border-gray-300 dark:border-gray-600 hover:border-green-400"
                    }`}
                  />
                </Form>
                <span
                  className={`flex-1 text-gray-800 dark:text-gray-100 ${
                    todo.completed ? "line-through text-gray-400 dark:text-gray-500" : ""
                  }`}
                >
                  {todo.title}
                </span>
                <Form method="post">
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="id" value={todo.id} />
                  <button
                    type="submit"
                    aria-label="Delete todo"
                    className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors"
                  >
                    ✕
                  </button>
                </Form>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="text-sm text-center text-gray-400 dark:text-gray-500">
            {todos.filter((t) => t.completed).length} of {todos.length} completed
          </p>
        )}
      </div>
    </main>
  );
}
