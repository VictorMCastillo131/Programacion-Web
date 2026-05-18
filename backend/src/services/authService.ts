import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as userRepo from '../repositories/userRepository';
import { JwtPayload } from '../types';

export const register = async (name: string, email: string, phone: string, password: string) => {
  const existing = await userRepo.findUserByEmail(email);
  if (existing) throw new Error('El email ya está registrado');

  const hashed = await bcrypt.hash(password, 10);
  const user = await userRepo.createUser(name, email, phone, hashed);
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET!, { expiresIn: '7d' });
  return { user, token };
};

export const login = async (email: string, password: string) => {
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error('Credenciales inválidas');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Credenciales inválidas');

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET!, { expiresIn: '7d' });
  return { user, token };
};