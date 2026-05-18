import { useState, useEffect } from 'react';
import { createContact, updateContact } from '../actions/contactActions';

interface Props {
  onSuccess: () => void;
  initialContact?: { id: string; name: string; phone: string } | null;
  onCancel: () => void;
}

const ContactForm = ({ onSuccess, initialContact, onCancel }: Props) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (initialContact) {
      setName(initialContact.name);
      setPhone(initialContact.phone);
    } else {
      setName('');
      setPhone('');
    }
  }, [initialContact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (initialContact) {
      await updateContact(initialContact.id, name, phone);
    } else {
      await createContact(name, phone);
    }
    onSuccess();
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-neutral-800 p-4 rounded-lg mb-4">
      <input type="text" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} className="bg-neutral-700 text-white p-2 rounded w-full mb-2" required />
      <input type="tel" placeholder="Teléfono (ej: 5215512345678)" value={phone} onChange={e => setPhone(e.target.value)} className="bg-neutral-700 text-white p-2 rounded w-full mb-2" required />
      <div className="flex gap-2">
        <button type="submit" className="bg-rose-600 px-4 py-2 rounded text-white">{initialContact ? 'Actualizar' : 'Agregar'}</button>
        <button type="button" onClick={onCancel} className="bg-gray-500 px-4 py-2 rounded text-white">Cancelar</button>
      </div>
    </form>
  );
};
export default ContactForm;