import express from 'express';
import cors from 'cors';
import teamsRouter from './routes/teams';
import meetingsRouter from './routes/meetings';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/teams', teamsRouter);
app.use('/meetings', meetingsRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
