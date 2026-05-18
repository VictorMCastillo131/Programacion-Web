interface Props {
  telefono: string;
  mensaje?: string;
}

const WhatsAppButton = ({ telefono, mensaje = 'Hola' }: Props) => {
  const enviar = () => {
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };
  return (
    <button onClick={enviar} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-lg">
      WhatsApp
    </button>
  );
};
export default WhatsAppButton;
