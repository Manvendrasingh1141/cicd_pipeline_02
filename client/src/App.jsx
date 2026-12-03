import { useEffect, useState } from "react";

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");

    async function loadTasks() {
        const response = await fetch(`${API_URL}/api/tasks`);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        setTasks(await response.json());
    }

    useEffect(() => {
        loadTasks().catch(err => setError(err.message));
    }, []);

    async function addTask(e) {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/tasks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title })
            });

            if (!response.ok) {
                throw new Error("Unable to create task");
            }

            setTitle("");
            setError("");
            await loadTasks();

        } catch (err) {
            setError(err.message);
        }
    }

    async function toggleTask(task) {
        try {
            const response = await fetch(
                `${API_URL}/api/tasks/${task._id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        completed: !task.completed
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Unable to update task");
            }

            await loadTasks();

        } catch (err) {
            setError(err.message);
        }
    }

    async function deleteTask(id) {
        try {
            const response = await fetch(
                `${API_URL}/api/tasks/${id}`,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error("Unable to delete task");
            }

            await loadTasks();

        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main>
            <h1>TaskFlow</h1>
            <p>Your personal task manager</p>

            <form onSubmit={addTask}>
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Enter a task"
                    required
                />

                <button type="submit">
                    Add Task
                </button>
            </form>

            {error && <p role="alert">{error}</p>}

            <ul>
                {tasks.map(task => (
                    <li key={task._id}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task)}
                        />

                        <span>
                            {task.title}
                        </span>

                        <button
                            onClick={() => deleteTask(task._id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default App;