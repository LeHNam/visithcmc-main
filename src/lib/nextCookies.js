import { cookies } from "next/headers";

export function get(name) {
    return cookies().get(name);
}

export function getAll() {
    return cookies().getAll();
}

export function create(name, value, days) {
    return cookies().set(name, value, {
        maxAge: days * 24 * 60 * 60,
        path: "/",
    });
}

export function delte(name) {
    return cookies().delete(name);
}
