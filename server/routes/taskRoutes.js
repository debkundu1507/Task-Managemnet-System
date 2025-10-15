const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Task = require('../models/Task');
const User = require('../models/User');

// Get all user's tasks, with optional filters
router.get('/', authMiddleware, async (req, res) => {
  try {
    const filters = { user: req.userId };
    const { category, status, priority } = req.query;

    if (category) filters.category = category;
    if (priority) filters.priority = priority;
    if (status) {
      if (status === 'Pending') filters.completed = false;
      else if (status === 'Completed') filters.completed = true;
      // Add support for 'In Progress' if you have it, or remove this line
    }

    const tasks = await Task.find(filters).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error('Fetch tasks error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new task
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, dueDate, category, priority } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const task = new Task({
      title,
      description,
      dueDate,
      category,
      priority: priority || 'Low',
      user: req.userId,
    });

    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Create task error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Toggle completed status and update user streak
router.patch('/:id/toggle', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      console.error('Invalid Task ID:', req.params.id);
      return res.status(400).json({ message: 'Invalid Task ID format' });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      console.error('Task not found:', req.params.id);
      return res.status(404).json({ message: 'Task not found' });
    }
    if (task.user.toString() !== req.userId) {
      console.error('Unauthorized toggle attempt:', req.params.id, req.userId);
      return res.status(401).json({ message: 'Unauthorized' });
    }

    task.completed = !task.completed;
    await task.save();

    // Streak logic only on marking as completed
    if (task.completed) {
      const user = await User.findById(req.userId);
      const today = new Date();
      // Only use date, not time
      today.setHours(0, 0, 0, 0);
      let lastDate = user.lastCompletedDate ? new Date(user.lastCompletedDate) : null;
      if (lastDate) lastDate.setHours(0, 0, 0, 0);

      if (lastDate) {
        const diffDays = Math.floor((today - lastDate) / (1000 * 3600 * 24));
        if (diffDays === 1) {
          user.streakCount += 1;
        } else if (diffDays > 1) {
          user.streakCount = 1;
        }
        // Same day: don't increment again
      } else {
        user.streakCount = 1;
      }

      user.lastCompletedDate = today;
      await user.save();
    }
    res.json(task);
  } catch (err) {
    console.error('Toggle task error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete task
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    console.log('Delete request id:', req.params.id);
    console.log('User id from token:', req.userId);

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      console.log('Invalid ID format:', req.params.id);
      return res.status(400).json({ message: 'Invalid Task ID format' });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      console.log('Task not found for ID:', req.params.id);
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.userId) {
      console.log('Unauthorized attempt by user:', req.userId);
      return res.status(401).json({ message: 'Unauthorized' });
    }

    await task.remove();
    console.log('Task deleted:', req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error('Error deleting task:', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// Get current user's streak
router.get('/streak', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ streakCount: user.streakCount || 0 });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
