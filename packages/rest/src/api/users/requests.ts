import type { Prisma, User } from "database";

export const fetchUsers = (data?: Prisma.UserFindManyArgs): Promise<User[]> =>
  fetch("http://localhost:3000/users", {
    method: "GET",
    body: data ? JSON.stringify(data) : undefined,
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => response.json());

export const fetchUser = (id: User["id"]): Promise<User> =>
  fetch(`http://localhost:3000/users/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => response.json());

export const createUser = (data: Prisma.UserCreateInput): Promise<User> =>
  fetch("http://localhost:3000/users", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => response.json());

export const updateUser = (data: Prisma.UserUpdateArgs): Promise<User> =>
  fetch("http://localhost:3000/users", {
    method: "PATCH",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => response.json());

export const deleteUser = (id: User["id"]): Promise<User> =>
  fetch(`http://localhost:3000/users/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => response.json());
