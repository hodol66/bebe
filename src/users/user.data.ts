import { User } from "./user.types.js";
import {v4 as uuid } from "uuid";

export const users: User[] = [
    {id: uuid(), email: "vovan@gmail.com", password: "123"},
    {id: uuid(), email: "nikitos@gmail.com", password: "123"},
    {id: uuid(), email: "yarik@gmail.com", password: "123"},
    {id: uuid(), email: "Sashaka@gmail.com", password: "123"},
    {id: uuid(), email: "Artem@gmail.com", password: "123"},
    {id: uuid(), email: "Stas@gmail.com", password: "123"},
];