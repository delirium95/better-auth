import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { users, User } from '../models/user';
import { signToken } from '../utils/jwt';
import { v4 as uuidv4 } from 'uuid';
import {auth} from "../lib/auth.ts";


export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    // if (users.find(u => u.email === email)) {
    //     return res.status(400).json({ message: 'User already exists' });
    // }
    //
    // const hashed = await bcrypt.hash(password, 10);
    // const user: User = { id: uuidv4(), email, password: hashed };
    // users.push(user);
    //
    // const token = signToken({ id: user.id });
    // res.json({ token });
    const data = await auth.api.signUpEmail({
        body: {
            name: "John Doe", // required
            email: "john.doe@example.com", // required
            password: "password1234", // required
            image: "https://example.com/image.png",
            callbackURL: "https://example.com/callback",
        },
    });
};

export const login = async (req: Request, res: Response) => {
    // const { email, password } = req.body;
    // const user = users.find(u => u.email === email);
    //
    // if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    //
    // const match = await bcrypt.compare(password, user.password);
    // if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    //
    // const token = signToken({ id: user.id });
    // res.json({ token });
    const data = await auth.api.signInEmail({
        body: {
            email: "john.doe@example.com", // required
            password: "password1234", // required
            rememberMe: true,
            callbackURL: "https://example.com/callback",
        },
        // This endpoint requires session cookies.
        headers: await headers(),
    });
};
