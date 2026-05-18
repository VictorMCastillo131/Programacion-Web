import { Request, Response } from 'express';
import * as contactService from '../services/contactService';

export const getContacts = async (req: Request, res: Response) => {
  const userId = req.userId!;
  const contacts = await contactService.listContacts(userId);
  res.json(contacts);
};

export const createContact = async (req: Request, res: Response) => {
  const userId = req.userId!;
  const { name, phone } = req.body;
  if (!name || !phone) return res.status(400).json({ message: 'Nombre y teléfono son requeridos' });
  const contact = await contactService.addContact(userId, name, phone);
  res.status(201).json(contact);
};

export const updateContact = async (req: Request<{ id: string }>, res: Response) => {
  const userId = req.userId!;
  const { id } = req.params;
  const { name, phone } = req.body;
  const updated = await contactService.editContact(id, userId, name, phone);
  res.json(updated);
};

export const deleteContact = async (req: Request<{ id: string }>, res: Response) => {
  const userId = req.userId!;
  const { id } = req.params;
  await contactService.removeContact(id, userId);
  res.status(204).send();
};