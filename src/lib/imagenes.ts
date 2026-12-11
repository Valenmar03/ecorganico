import type { ImageMetadata } from "astro";

const imagenes = import.meta.glob<{ default: ImageMetadata }>("../assets/img/main/*.{jpg,jpeg,png,webp}", {
   eager: true,
});

/** Foto principal de un producto (archivo dentro de src/assets/img/main). */
export function imagenProducto(archivo: string): ImageMetadata {
   const hit = Object.entries(imagenes).find(([ruta]) => ruta.endsWith(`/${archivo}`));
   if (!hit) throw new Error(`Falta la imagen de producto ${archivo} en src/assets/img/main`);
   return hit[1].default;
}

const ORDEN = ["insecticida", "sanidad", "fertilizante", "absorbente"];

/** Insecticida primero; el resto en el orden de ORDEN y lo desconocido al final. */
export function ordenarProductos<T extends { id: string }>(productos: T[]): T[] {
   const pos = (id: string) => {
      const i = ORDEN.indexOf(id.toLowerCase());
      return i === -1 ? ORDEN.length : i;
   };
   return [...productos].sort((a, b) => pos(a.id) - pos(b.id));
}
