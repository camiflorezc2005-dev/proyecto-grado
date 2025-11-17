// /js/registroController.js
import { ProyectoModel } from "../models/ProyectoModel.js";

const btnRegistrar = document.getElementById("btnRegistrar");
const btnBack = document.getElementById("btn-back");
const estudianteInput = document.getElementById("estudiante");
const msg = document.getElementById("msg");

// Si hay una sesión de estudiante, autocompleta
const sesion = JSON.parse(localStorage.getItem("sesionActiva")); // formato: { nombre, codigo, programa, ... }

if (!sesion) {
  // Si no hay sesión activa, redirigir al login (criterio: Given que soy estudiante y tengo acceso al sistema)
  alert("Debes iniciar sesión como estudiante para registrar un proyecto.");
  window.location.href = "./login.html"; // ajusta ruta según donde abras el index
} else {
  estudianteInput.value = `${sesion.nombre} - ${sesion.codigo}`;
  // Si quieres que programa también se autocomplete:
  const progInput = document.getElementById("programa");
  if (sesion.programa) progInput.value = sesion.programa;
}

btnRegistrar.addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value.trim();
  const resumen = document.getElementById("resumen").value.trim();
  const programa = document.getElementById("programa").value.trim();

  if (!titulo || !resumen || !programa) {
    showMsg("Todos los campos son obligatorios");
    return;
  }

  const proyecto = ProyectoModel.create({
    titulo,
    resumen,
    estudianteId: sesion.codigo,
    estudianteNombre: sesion.nombre,
    programa
  });

  showMsg("Proyecto registrado con éxito (ID: " + proyecto.id + ")");
  // notificar a coordinación -> en esta implementación simulamos con una entrada en localStorage de "notificaciones"
  const notifs = JSON.parse(localStorage.getItem("notificaciones") || "[]");
  notifs.push({
    id: Date.now().toString(),
    tipo: "nuevo_proyecto",
    proyectoId: proyecto.id,
    mensaje: `Nuevo proyecto registrado: ${proyecto.titulo}`,
    fecha: new Date().toISOString()
  });
  localStorage.setItem("notificaciones", JSON.stringify(notifs));

  setTimeout(() => {
    window.location.href = "./estudiante.html"; // volver al panel del estudiante
  }, 900);
});

btnBack.addEventListener("click", () => {
  window.location.href = "./estudiante.html";
});

function showMsg(text) {
  msg.classList.remove("hidden");
  msg.innerText = text;
  setTimeout(()=> msg.classList.add("hidden"), 2500);
}
