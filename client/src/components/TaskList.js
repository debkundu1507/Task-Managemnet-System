import React from 'react';

function TaskList({ tasks, onEdit }) {
  if (tasks.length === 0) return <p>No tasks found.</p>;

  const handleDelete = async (taskId) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        // Reload or remove deleted task from UI
        window.location.reload(); // Simple reload for now
      }
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <li key={task._id} className="border p-4 rounded shadow">
          <h3 className="font-semibold text-xl">{task.title}</h3>
          <p className="text-gray-700">{task.description}</p>
          <p className="text-sm text-gray-500">
            Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
          </p>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
          <p>Category: {task.category}</p>
          <div className="mt-2 flex space-x-2">
            <button
              onClick={() => onEdit(task)}
              className="bg-yellow-400 text-white py-1 px-3 rounded hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(task._id)}
              className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
