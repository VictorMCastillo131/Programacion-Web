import { iniciarSesion, registrarse } from "../actions/FormAction";
import { useState } from "react";
import toast from "react-hot-toast";

const Form = () => {
  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const cambiarEstado = () => {
    setEsRegistro(!esRegistro);
    setEmail("");
    setPassword("");
    setName("");
    setPhone("");
  };

  const manejarFormulario = async (evt: React.FormEvent) => {
    evt.preventDefault();
    try {
      if (esRegistro) {
        await registrarse(name, email, phone, password);
        toast.success("Registrado correctamente");
      } else {
        await iniciarSesion(email, password);
        toast.success("Bienvenido");
      }
      window.location.reload();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form className="w-full max-w-sm mx-auto" onSubmit={manejarFormulario}>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-rose-500 mb-2">
            {esRegistro ? "Regístrate" : "Ingresar"}
          </h2>
        </div>

        {esRegistro && (
          <>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="name">
                Nombre
              </label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="w-full rounded-lg py-3 px-4 bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-neutral-600 transition"
                type="text"
                name="name"
                id="name"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="phone">
                Teléfono
              </label>
              <input
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
                className="w-full rounded-lg py-3 px-4 bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-neutral-600 transition"
                type="tel"
                name="phone"
                id="phone"
                placeholder="5215512345678"
                required
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="user">
            Correo
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="w-full rounded-lg py-3 px-4 bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-neutral-600 transition"
            type="email"
            name="user"
            id="user"
            placeholder="correo@ejemplo.com"
            required
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2" htmlFor="password">
            Contraseña
          </label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="w-full rounded-lg py-3 px-4 bg-neutral-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-neutral-600 transition"
            type="password"
            name="password"
            id="password"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-rose-600 text-white font-semibold py-3 rounded-lg hover:bg-rose-700 transition duration-200 shadow-lg"
        >
          {esRegistro ? "Registrarse" : "Inicia Sesión"}
        </button>
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-400 text-sm">
          {esRegistro ? "¿Ya tienes una cuenta?" : "¿Aún no tienes una cuenta?"}
          <button
            className="ml-2 text-rose-500 hover:text-rose-400 font-medium transition"
            onClick={cambiarEstado}
            type="button"
          >
            {esRegistro ? "Inicia sesión" : "Regístrate"}
          </button>
        </p>
      </div>
    </form>
  );
};

export default Form;
