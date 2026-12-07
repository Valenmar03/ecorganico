export const TELEFONO = "+5491159606813";
export const TELEFONO_VISIBLE = "+54 9 11 5960-6813";
export const EMAIL = "ecorganico.distribuidora@gmail.com";
export const MENSAJE_GENERAL =
   "Hola! Me gustaría recibir más información sobre sus productos.";

export function whatsapp(mensaje: string = MENSAJE_GENERAL) {
   return `https://wa.me/${TELEFONO.replace("+", "")}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeProducto(titulo: string, presentacion?: string) {
   return presentacion
      ? `Hola! Quiero consultar por DiatomiD ${titulo}, presentación ${presentacion}. ¿Precio y disponibilidad?`
      : `Hola! Quiero consultar por DiatomiD ${titulo}. ¿Qué presentaciones tienen y a qué precio?`;
}

/** "5 kg." → "5 kg" para mostrar en chips. */
export function limpiarPresentacion(v: string) {
   return v.replace(/\.$/, "").trim();
}
