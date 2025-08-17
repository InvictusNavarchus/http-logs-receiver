
import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const dataDir = path.join(__dirname, '../data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

app.use(express.json());

app.post('/logs', (req: Request, res: Response) => {
  const logData = req.body;
  const timestamp = new Date().toISOString();
  const logFilePath = path.join(dataDir, `${timestamp}.json`);

  fs.writeFile(logFilePath, JSON.stringify(logData, null, 2), (err) => {
    if (err) {
      console.error('Failed to write log file:', err);
      return res.status(500).send('Failed to store log');
    }
    res.status(200).send('Log received');
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
