import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/database.js';
import errorHandler from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Load env variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      // Vercel deployments - comprehensive patterns
      /^https:\/\/.*\.vercel\.app$/,
      /^https:\/\/.*-sinchusuresh.*\.vercel\.app$/,
      /^https:\/\/.*-sinchusureshs-projects\.vercel\.app$/,
      /^https:\/\/productivity.*\.vercel\.app$/,
      /^https:\/\/.*-projects\.vercel\.app$/,
      
      // Specific URLs
      'https://productivity-manager-gztbee2wv-reena-coderrrs-projects.vercel.app',
      'https://productivity-manager-giwscjdwp-reena-coderrrs-projects.vercel.app',
      'https://productivity-manager-jade.vercel.app',
      'https://productivity-lake.vercel.app',
      'https://productivity-pro.vercel.app',
      'https://productivity-mfcythqtn-sinchusureshs-projects.vercel.app', // Current deployment
      'https://sinchusuresh.github.io',
      
      // Local development
      'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:8081',
      'http://localhost:8080',
      'http://localhost:4173', // Vite preview
    ];
    
    // In development, allow all origins
    if (process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    
    // Log the origin for debugging
    console.log('CORS check for origin:', origin);
    
    // Check if origin matches any allowed pattern
    const isAllowed = allowedOrigins.some(allowedOrigin => {
      if (typeof allowedOrigin === 'string') {
        return allowedOrigin === origin;
      } else if (allowedOrigin instanceof RegExp) {
        return allowedOrigin.test(origin);
      }
      return false;
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control',
    'Pragma'
  ],
  exposedHeaders: ['Authorization'],
  optionsSuccessStatus: 200 // For legacy browser support
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handle preflight requests
app.options('*', cors(corsOptions));

// Routes
// Root endpoints
app.get('/', (req, res) => {
  res.json({ 
    message: 'Peak Mind Canvas API',
    version: '1.0.0',
    status: 'running',
    cors: {
      allowedOrigins: corsOptions.origin,
      credentials: corsOptions.credentials
    }
  });
});

// API root endpoint
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Peak Mind Canvas API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      auth: '/api/auth',
      tasks: '/api/tasks',
      expenses: '/api/expenses',
      admin: '/api/admin'
    },
    cors: {
      allowedOrigins: corsOptions.origin,
      credentials: corsOptions.credentials
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/admin', adminRoutes);

// Error handler (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

