export interface User {
    id: number;
    name: string;
    email: string;
    password?: string;
    birthdate?: string;
}

let users: User[] = [];
let nextId: number = 1;

export const getUsers = (): User[] => users;

export const getUserById = (id: string | number): User | undefined => {
    return users.find(u => u.id === parseInt(id as string));
};

export const addUser = (name: string, email: string, password?: string, birthdate?: string): User => {
    const newUser: User = { id: nextId++, name, email };
    if (password !== undefined) newUser.password = password;
    if (birthdate !== undefined) newUser.birthdate = birthdate;
    users.push(newUser);
    return newUser;
};

export const updateUser = (id: string | number, name?: string, email?: string, password?: string, birthdate?: string): User | null => {
    const user = users.find(u => u.id === parseInt(id as string));
    if (user) {
        if (name) user.name = name;
        if (email) user.email = email;
        if (password) user.password = password;
        if (birthdate) user.birthdate = birthdate;
        return user;
    }
    return null;
};

export const deleteUser = (id: string | number): User | null => {
    const index = users.findIndex(u => u.id === parseInt(id as string));
    if (index !== -1) {
        return users.splice(index, 1)[0] || null;
    }
    return null;
};
