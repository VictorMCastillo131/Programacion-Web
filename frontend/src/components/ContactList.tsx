import { useEffect, useState } from 'react';
import { fetchContacts, deleteContact } from '../actions/contactActions';
import WhatsAppButton from './WhatsAppButton';
import ContactForm from './ContactForm';

interface Contact {
  id: string;
  name: string;
  phone: string;
}

const ContactList = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editing, setEditing] = useState<Contact | null>(null);

  const load = async () => {
    const data = await fetchContacts();
    setContacts(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteContact(id);
    load();
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl text-white mb-4">Mis Contactos</h2>
      <ContactForm onSuccess={load} initialContact={editing} onCancel={() => setEditing(null)} />
      <div className="mt-5 space-y-3">
        {contacts.map((c) => (
          <div key={c.id} className="bg-zinc-800 p-4 rounded-xl flex justify-between items-center">
            <div>
              <h3 className="text-white text-xl">{c.name}</h3>
              <p className="text-zinc-400">{c.phone}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(c)} className="bg-blue-600 px-3 py-1 rounded text-white">Editar</button>
              <button onClick={() => handleDelete(c.id)} className="bg-red-600 px-3 py-1 rounded text-white">Eliminar</button>
              <WhatsAppButton telefono={c.phone} mensaje={`Hola ${c.name}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ContactList;