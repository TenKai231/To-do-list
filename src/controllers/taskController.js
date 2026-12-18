import Task from '../models/Task.js';

const send = (res, data, message = 'Berhasil', status = 200) =>
  res.status(status).json({ success: true, data, message });

const notFoundError = () => {
  const err = new Error('Task tidak ditemukan');
  err.status = 404;
  return err;
};

const ALLOWED = ['title', 'description', 'completed', 'priority', 'dueDate'];
const pick = (body) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => ALLOWED.includes(k)));

export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(pick(req.body));
    send(res, task, 'Task berhasil ditambahkan', 201);
  } catch (err) {
    next(err);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status === 'done') filter.completed = true;
    if (req.query.status === 'active') filter.completed = false;
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    send(res, tasks, 'Daftar task');
  } catch (err) {
    next(err);
  }
};

export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) throw notFoundError();
    send(res, task);
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!task) throw notFoundError();
    send(res, task, 'Task berhasil diperbarui');
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) throw notFoundError();
    send(res, task, 'Task berhasil dihapus');
  } catch (err) {
    next(err);
  }
};
