import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {loginRouter} from './routes/loggedIn'

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use('/loggedIn', loginRouter)




app.listen(process.env.PORT, () => {
    
    
});