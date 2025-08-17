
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

app.post('/logs', async (req: Request, res: Response) => {
  const logData = req.body;

  const dataLogPath = path.join(dataDir, 'logs.jsonl');
  const prettyLogPath = path.join(dataDir, 'logs_pretty.json');

  const dataLogEntry = JSON.stringify(logData) + '\n';

  try {
    // Append to the raw JSONL file
    await fs.promises.appendFile(dataLogPath, dataLogEntry);

    // Read, update, and write the pretty JSON file
    let logs: any[] = [];
    try {
      const fileContent = await fs.promises.readFile(prettyLogPath, 'utf-8');
      const parsedData = JSON.parse(fileContent);
      if (Array.isArray(parsedData)) {
        logs = parsedData;
      }
    } catch (error) {
      // If file doesn't exist, is empty, or contains invalid JSON,
      // we'll start with an empty array. We log the error for debugging.
      const err = error as { code?: string };
      if (err.code !== 'ENOENT') {
        console.error(`Could not parse ${prettyLogPath}, starting a new log array.`, error);
      }
    }

    logs.push(logData);
    await fs.promises.writeFile(prettyLogPath, JSON.stringify(logs, null, 2));

    res.status(200).send('Log received');
  } catch (err) {
    console.error('Failed to store log:', err);
    res.status(500).send('Failed to store log');
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
