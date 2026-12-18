import mongoose from 'mongoose';

const badRequest = (message) => {
  const err = new Error(message);
  err.status = 400;
  return err;
};

export const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return next(badRequest('ID tidak valid'));
  next();
};

// required=true untuk create; false untuk update (title opsional tapi tidak boleh kosong)
export const validateTitle = (required) => (req, res, next) => {
  const { title } = req.body ?? {};
  if (title === undefined) {
    return required ? next(badRequest('Judul wajib diisi')) : next();
  }
  if (typeof title !== 'string' || !title.trim()) return next(badRequest('Judul tidak boleh kosong'));
  if (title.trim().length > 100) return next(badRequest('Judul maksimal 100 karakter'));
  next();
};
