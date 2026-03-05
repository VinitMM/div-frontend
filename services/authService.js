// Dummy Auth Service (Frontend Only)

let fakeUser = null;

export const registerUser = async (email, password) => {
  fakeUser = { email, password };
  return true;
};

export const loginUser = async (email, password) => {
  if (fakeUser && fakeUser.email === email && fakeUser.password === password) {
    return true;
  } else {
    throw new Error("Invalid Email or Password");
  }
};