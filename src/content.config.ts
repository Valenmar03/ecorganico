import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

export const productsSchema = z.object({
    title: z.string(),
    supplier: z.string(),
    description: z.string(),
    /** Una línea concreta: para qué sirve y dónde se usa. */
    summary: z.string().optional(),
    /** Orden en la landing (menor primero). */
    order: z.number().optional(),
    mainImg: z.string(),
    images: z.array(z.string()).default([]),
    variants: z.array(z.string()),
    fullDescription: z.string(),
})

const products = defineCollection({
    loader: glob({ pattern: "**/*.md", base: './src/content/products'}),
    schema: productsSchema
})

export type Product = z.infer<typeof productsSchema>
export const collections = { products }
