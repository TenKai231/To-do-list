import 'dotenv/config';
import mongoose from 'mongoose';
import app from './src/app.js';

const PORT = process.env.PORT || 5000;

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB terhubung');
  app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
} catch (err) {
  console.error('Gagal terhubung ke MongoDB:', err.message);
  process.exit(1);
}
