import { userModel, User } from "../models/userModel";

const getUserByEmailIdAndPassword = (email: string, password: string): User | null => {
  try {
    const user = userModel.findOne(email);
    if (user) {
      if (isUserValid(user, password)) {
        return user;
      }
    }
  } catch {
    // user not found
  }
  return null;
};

const getUserById = (id: number): User | null => {
  try {
    const user = userModel.findById(id);
    if (user) {
      return user;
    }
  } catch {
    // user not found
  }
  return null;
};

function isUserValid(user: User, password: string): boolean {
  return user.password === password;
}

export {
  getUserByEmailIdAndPassword,
  getUserById,
};
