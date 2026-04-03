// src/index.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import your route modules
import authRoutes from './routes/auth';
import recordsRoutes from './routes/record';
import dashboardRoutes from './routes/dashboard';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// --- 1. GLOBAL MIDDLEWARE MUST COME FIRST ---
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests so req.body works!

// --- 2. MOUNT API ROUTES AFTER MIDDLEWARE ---
app.use('/api/auth', authRoutes);
app.use('/api/records', recordsRoutes);
app.use('/api/dashboard', dashboardRoutes);

// --- 3. BASE ENDPOINTS ---
// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to the Finance Dashboard API!');
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ 
    status: 'success', 
    message: 'Finance Dashboard API is running smoothly!' 
  });
});
// --- 4. GLOBAL ERROR HANDLER ---
// This catches any errors thrown in your routes and returns a clean JSON response
app.use((err: Error, req: Request, res: Response, next: express.NextFunction) => {
  console.error('🚨 [Error]:', err.message);
  res.status(500).json({
    status: 'error',
    message: 'An unexpected internal server error occurred.',
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});