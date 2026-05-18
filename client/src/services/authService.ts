import API from "./api";

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export const registerUser = (data: RegisterData) => {
  return API.post("/auth/register", data);
};

export const loginUser = (data: LoginData) => {
  return API.post("/auth/login", data);
};