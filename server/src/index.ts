import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import policyRoutes from './routes/policyRoutes';
import authRoutes from './routes/authRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Allow only the frontend to access tokens
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/policies', policyRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.send('Insurance Dashboard API is running...');
});

app.get('/test', (req, res) => {
  res.send('Test <h1>Insurance Dashboard</h1> API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
