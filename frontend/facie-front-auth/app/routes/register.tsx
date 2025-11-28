import type { Route } from "./+types/register";
import {useState} from "react";
import {authClient} from "~/lib/client-auth";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Register" },
        { name: "description", content: "Register" },
    ];
}

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    async function register(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        await authClient.signUp.email({
            email,
            password,
            name
        }, {
            onSuccess: (ctx) => console.log(ctx),
            onError: (err) => console.log(err)
        });
        console.log('success');
    }

    return <div>
        <form onSubmit={register}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}/>
            <button type="submit">reg</button>
        </form>
    </div>;
}
