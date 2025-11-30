import React, { useState, useEffect } from "react";

function Todo({ user, setUser }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState("");
    const [category, setCategory] = useState("");
    const [priority, setPriority] = useState("");
    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");
    const [editPriority, setEditPriority] = useState("");

    const priorityRank = {
        High: 1,
        Medium: 2,
        Low: 3
    };

    useEffect(() => {
        const allUsers = JSON.parse(localStorage.getItem("users")) || [];
        const found = allUsers.find((u) => u.email == user);

        if (found) {
            setCurrentUser(found);
            setTodos(found.todos || []);
        }
    }, [user]);

    useEffect(() => {
        if (!currentUser) return;
        const allUsers = JSON.parse(localStorage.getItem("users")) || [];

        const updateUsers = allUsers.map((u) => u.email === currentUser.email ? { ...u, todos } : u);
        localStorage.setItem("users", JSON.stringify(updateUsers));
    }, [todos, currentUser]);

    const logout = () => {
        localStorage.removeItem("loggedInUser");
        setUser(null);
    }

    const addTodo = () => {
        if (!task.trim()) return;

        const newTodo = {
            id: Date.now(),
            category,
            task,
            priority,
            completed: false
        };
        setTodos([...todos, newTodo]);
        setTask("");
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    }

    const toggleCompleted = (id) => {
        setTodos(
            todos.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
        );
    };

    const startEdit = (todo) => {
        setEditId(todo.id);
        setEditText(todo.task);
        setEditPriority(todo.priority);
    }

    const saveEdit = (id) => {
        setTodos(todos.map((t) => t.id === id ? { ...t, task: editText, priority: editPriority } : t));

        setEditId(null);
        setEditText("");
        setEditPriority("");
    }
    const cancelEdit = () => {
        setEditId(null);
        setEditText("");
        
    }

return (
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-2xl shadow-xl">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Welcome <span className="text-blue-600">{currentUser?.name}</span>
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          Logout
        </button>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option value="work">Work</option>
          <option value="study">Study</option>
          <option value="home">Home</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="p-3 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      
      <div className="flex gap-4 mb-8">
        <textarea
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 p-3 border rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-green-400 resize-none"
        />

        <button
          onClick={addTodo}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg shadow-md transition"
        >
          Add
        </button>
      </div>

    
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="p-3 text-left">Done</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Task</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {todos
              .filter((todo) =>
                todo.task.toLowerCase().includes(search.toLowerCase())
              )
              .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority])
              .map((todo) => (
                <tr
                  key={todo.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleCompleted(todo.id)}
                      className="w-5 h-5 accent-green-600"
                    />
                  </td>

                 
                  <td className="p-3 capitalize text-gray-700 font-medium">
                    {todo.category}
                  </td>

                  
                  <td className="p-3 text-gray-800">
                    {editId === todo.id ? (
                      <textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="border p-2 rounded-lg w-full outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      todo.task
                    )}
                  </td>

                  
                  <td className="p-3">
                    {editId === todo.id ? (
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                        className="border p-2 rounded-lg outline-none"
                      >
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                    ) : (
                      <span
                        className={`px-4 py-1 text-white text-sm rounded-full shadow-md
                          ${
                            todo.priority === "High"
                              ? "bg-red-500"
                              : todo.priority === "Medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }`}
                      >
                        {todo.priority}
                      </span>
                    )}
                  </td>

                  
                  <td className="p-3 text-center">
                    {editId === todo.id ? (
                      <>
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-lg mr-2 shadow hover:bg-blue-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-400 text-white px-3 py-1 rounded-lg shadow hover:bg-gray-500"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(todo)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-lg mr-2 shadow hover:bg-blue-600"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-lg shadow hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

}

export default Todo;

