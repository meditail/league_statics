import express from 'express';
import accountDataRouter from './router/account.router';
import syncRouter from './router/sync.router';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/account', accountDataRouter);
app.use('/sync', syncRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
