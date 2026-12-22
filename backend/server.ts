import express from 'express';
import profileRouter from './router/profile.router';
import matchRouter from './router/match.router';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/profile', profileRouter);
app.use('/matches', matchRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
