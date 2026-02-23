export interface User {
  id: number;
  name: string;
  email?: string;
  password?: string;
  githubId?: string;
  role: 'user' | 'admin';
}

const database: User[] = [
  {
    id: 1,
    name: "Jimmy Smith",
    email: "jimmy123@gmail.com",
    password: "jimmy123!",
    role: 'admin',
  },
  {
    id: 2,
    name: "Johnny Doe",
    email: "johnny123@gmail.com",
    password: "johnny123!",
    role: 'user',
  },
  {
    id: 3,
    name: "Jonathan Chen",
    email: "jonathan123@gmail.com",
    password: "jonathan123!",
    role: 'user',
  },
];

const userModel = {
  findOne: (email: string) => {
    const user = database.find((user) => user.email === email);
    if (user) {
      return user;
    }
    throw new Error(`Couldn't find user with email: ${email}`);
  },
  findById: (id: number) => {
    const user = database.find((user) => user.id === id);
    if (user) {
      return user;
    }
    throw new Error(`Couldn't find user with id: ${id}`);
  },
};

export const findByGithubId = (githubId: string): User | null => {
  return database.find(u => u.githubId === githubId) ?? null;
};

export const createGithubUser = (profile: { id: string; displayName: string }): User => {
  const newUser: User = {
    id:       database.length + 1,
    name:     profile.displayName,
    githubId: profile.id,
    role:     'user',
  };
  database.push(newUser);
  return newUser;
};

export { database, userModel };
