const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const tasks = await Task.find({ user: userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const task = new Task({ ...req.body, user: userId });
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create task' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const taskId = req.params.id;
    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, user: userId }, 
      req.body, 
      { new: true }
    );
    if (!updatedTask) return res.status(404).json({ message: 'Task not found' });
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update task' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const userId = req.user.userId;
    const taskId = req.params.id;
    const deleted = await Task.findOneAndDelete({ _id: taskId, user: userId });
    if (!deleted) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete task' });
  }
};

exports.searchTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const query = req.query.query || '';
    const tasks = await Task.find({
      user: userId,
      title: { $regex: query, $options: 'i' }
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Search failed' });
  }
};

exports.filterByCategory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const category = req.params.category;
    const tasks = await Task.find({ user: userId, category });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Filtering failed' });
  }
};
