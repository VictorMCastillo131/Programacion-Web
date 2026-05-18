import { API_URL } from '../utils/urls';

const getToken = () => localStorage.getItem('token');

export const fetchContacts = async () => {
  const res = await fetch(`${API_URL}/contacts`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error('Error al cargar contactos');
  return res.json();
};

export const createContact = async (name: string, phone: string) => {
  const res = await fetch(`${API_URL}/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ name, phone }),
  });
  if (!res.ok) throw new Error('Error al crear contacto');
  return res.json();
};

export const updateContact = async (id: string, name: string, phone: string) => {
  const res = await fetch(`${API_URL}/contacts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ name, phone }),
  });
  if (!res.ok) throw new Error('Error al actualizar');
  return res.json();
};

export const deleteContact = async (id: string) => {
  const res = await fetch(`${API_URL}/contacts/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error('Error al eliminar');
};