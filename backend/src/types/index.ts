export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;        // nuevo
  password_hash: string;
  created_at: Date;
}

export interface Contact {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  created_at: Date;
}

export interface JwtPayload {
  id: string;
  email: string;
}