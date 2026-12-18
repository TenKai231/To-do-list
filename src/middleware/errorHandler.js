export const notFound = (req, res, next) => {
  const err = new Error(`Route ${req.originalUrl} tidak ditemukan`);
  err.status = 404;
  next(err);
};

export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Terjadi kesalahan pada server';

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Format data tidak valid';
  }

  if (status === 500) console.error(err);
  res.status(status).json({ success: false, data: null, message });
};
