import { Request, Response } from 'express';
import * as authService from '../services/authService';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }
    const { user, token } = await authService.register(name, email, phone, password);
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone }, token });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña requeridos' });
    }
    const { user, token } = await authService.login(email, password);
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};