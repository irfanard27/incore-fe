export interface User {
  name: string;
  email: string;
}

export interface LoginParams {
  email: string;
  password: string;
}

export interface LoginResponse {
  data: {
    access_token: string;
    user: User;
  };
}

export interface RegisterParams {
  name: string;
  email: string;
  password: string;
}
