import { getCollection } from "astro:content";
import type { ImageMetadata } from "astro";

const imagenes = import.meta.glob<{ default: ImageMetadata }>(
   "../assets/products/*.{jpg,jpeg,png,webp}",
   { eager: true },
);

const recortes = import.meta.glob<{ default: ImageMetadata }>("../assets/products/*-recorte.webp", { eager: true });

export function imagenProducto(archivo: string): ImageMetadata {
   const hit = Object.entries(imagenes).find(([ruta]) => ruta.endsWith(`/${archivo}`));
   if (!hit) throw new Error(`Falta la imagen de producto ${archivo} en src/assets/products`);
   return hit[1].default;
}

export async function productosOrdenados() {
   const productos = await getCollection("products");
   return productos.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
}

/** Bolsa recortada (fondo transparente) para mostrarla sobre un fondo común. */
export function recorteProducto(archivo: string): ImageMetadata {
   const nombre = archivo.replace(/\.[^.]+$/, "");
   const hit = Object.entries(recortes).find(([ruta]) => ruta.endsWith(`/${nombre}-recorte.webp`));
   if (!hit) throw new Error(`Falta el recorte de ${archivo} en src/assets/products`);
   return hit[1].default;
}
