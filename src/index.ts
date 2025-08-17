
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

  const dataLogPath = path.join(dataDir, 'logs.jsonl');
  const prettyLogPath = path.join(dataDir, 'logs_pretty.json');

  const dataLogEntry = JSON.stringify(logData) + '\n';
  const prettyLogEntry = JSON.stringify(logData, null, 2) + '\n';

  fs.appendFile(dataLogPath, dataLogEntry, (err) => {
    if (err) {
      console.error('Failed to write to data log file:', err);
      // Still try to write to the other file
    }
  });

  fs.appendFile(prettyLogPath, prettyLogEntry, (err) => {
    if (err) {
      console.error('Failed to write to pretty log file:', err);
      return res.status(500).send('Failed to store log');
    }
  });

  res.status(200).send('Log received');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
