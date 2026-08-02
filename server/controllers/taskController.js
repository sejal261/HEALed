import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const task = new Task({ userId: req.user.id, task: req.body.task });
  await task.save();
  res.json(task);
};

export const getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
};
