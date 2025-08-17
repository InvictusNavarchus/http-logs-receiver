
import express, { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/logs', (req: Request, res: Response) => {
  const logData = req.body;
  console.log('Received log:', JSON.stringify(logData, null, 2));
  res.status(200).send('Log received');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
