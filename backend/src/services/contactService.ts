import * as contactRepo from '../repositories/contactRepository';

export const addContact = async (userId: string, name: string, phone: string) => {
  // Limpiar número: eliminar espacios, guiones, paréntesis
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  if (!cleanPhone.match(/^\d+$/)) throw new Error('El teléfono solo debe contener números');
  return await contactRepo.createContact(userId, name, cleanPhone);
};

export const listContacts = async (userId: string) => {
  return await contactRepo.getContactsByUser(userId);
};

export const editContact = async (contactId: string, userId: string, name: string, phone: string) => {
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  if (!cleanPhone.match(/^\d+$/)) throw new Error('El teléfono solo debe contener números');
  const updated = await contactRepo.updateContact(contactId, userId, name, cleanPhone);
  if (!updated) throw new Error('Contacto no encontrado');
  return updated;
};

export const removeContact = async (contactId: string, userId: string) => {
  const deleted = await contactRepo.deleteContact(contactId, userId);
  if (!deleted) throw new Error('Contacto no encontrado');
  return true;
};