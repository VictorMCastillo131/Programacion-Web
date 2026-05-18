// src/actions/FormAction.tsx
import toast from "react-hot-toast";
import { URL_USERS } from "../utils/urls";

export const iniciarSesion = async (email: string, password: string) => {
  const res = await fetch(`${URL_USERS}/ingresar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Error al iniciar sesión");
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
};

export const registrarse = async (name: string, email: string, phone: string, password: string) => {
  const res = await fetch(`${URL_USERS}/registrarse`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Error al registrarse");
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
};