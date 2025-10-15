import React, { useState, useEffect } from 'react';

function TaskForm({ existingTask, onSave, onCancel }) {
  const [title, setTitle] = useState(existingTask?.title || '');
  const [description, setDescription] = useState(existingTask?.description || '');
  const [dueDate, setDueDate] = useState(existingTask?.dueDate ? existingTask.dueDate.split('T')[0] : '');
  const [status, setStatus] = useState(existingTask?.status || 'pending');
  const [priority, setPriority] = useState(existingTask?.priority || 'Medium');
  const [category, setCategory] = useState(existingTask?.category || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, description, dueDate, status, priority, category });
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded mb-6 bg-white shadow-md">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="border p-2 rounded w-full mb-3"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 rounded w-full mb-3"
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="border p-2 rounded w-full mb-3"
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 rounded w-full mb-3">
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
      <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border p-2 rounded w-full mb-3">
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className="border p-2 rounded w-full mb-3"
      />
      <div className="flex space-x-4">
        <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
          Save
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-300 py-2 px-4 rounded hover:bg-gray-400">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
