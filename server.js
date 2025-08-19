import express from 'express';
import { APP_PORT, DB_URL } from './config/index.js';
import errorHandler from './middlewares/errorHandler.js';
const app = express();

import routes from './routes/index.js';
import mongoose from 'mongoose';



mongoose.connect(DB_URL, { useNewUrlParser: true, useUnifiedTopology: true });
    const connection = mongoose.connection;
    connection.once('open', () => {
        console.log('Connected to MongoDB');
    }).on('error', (error) => {
        console.log('Error connecting to MongoDB:', error);
    });
app.use(express.json());

app.use('/api', routes);




app.use(errorHandler);
app.listen(APP_PORT, () => console.log(`Listening on port ${APP_PORT}.`));