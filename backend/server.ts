import express from 'express';
import accountDataRouter from './router/account.router';
import matchRouter from './router/match.router';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/account', accountDataRouter);
app.use('/match', matchRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
