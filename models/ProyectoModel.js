// /models/ProyectoModel.js
import { Storage } from "./Storage.js";

export class ProyectoModel {
  static key = "proyectos";

  static create({ titulo, resumen, estudianteId, estudianteNombre, programa }) {
    const proyecto = {
      id: Date.now().toString(),
      titulo,
      resumen,
      estudianteId: estudianteId || null,
      estudianteNombre: estudianteNombre || null,
      programa: programa || null,
      director: null,
      jurados: [],
      entregables: [],
      sustentacion: null,
      evaluaciones: [],
      estado: "Registrado",
      createdAt: new Date().toISOString()
    };
    Storage.push(ProyectoModel.key, proyecto);
    return proyecto;
  }

  static all() {
    return Storage.get(ProyectoModel.key);
  }

  static find(id) {
    return ProyectoModel.all().find(p => p.id === id);
  }

  static update(id, patch) {
    return Storage.updateById(ProyectoModel.key, id, patch);
  }
}
