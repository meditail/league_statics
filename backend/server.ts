import express from 'express';
import profileRouter from './controller/profile.router';

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/profile', profileRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
