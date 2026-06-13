import express from 'express';
import cors from 'cors';
import path from 'path';
import { router } from './routes';

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend from public folder
app.use('/', express.static(path.join(__dirname, '..', 'public')));

// API routes
app.use('/api', router);

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
