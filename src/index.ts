import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.ts';
import {toNodeHandler} from "better-auth/node";
import {auth} from "./lib/auth.ts";

dotenv.config({ path: '.env'});

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.all("/api/auth/{*any}", toNodeHandler(auth));
console.log(process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);

app.get('/', (req, res) => res.send('Auth service running'));
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Auth service running on ${PORT}`));
