import { z } from "zod";

export const BentoItemSchema = z.object({
    type: z.enum(["text", "image", "stats"]),
    layout: z.enum(["small", "medium", "large", "wide", "tall"]).optional(),
    content: z.string().optional(),
    url: z.string().optional(),
    label: z.string().optional(),
    value: z.string().optional(),
});

export const BerandaSchema = z.object({
    title: z.string().min(1, "Judul beranda harus diisi"),
    description: z.string().min(1, "Deskripsi beranda harus diisi"),
    carousel_images: z.array(z.string().url("URL gambar tidak valid")).default([]),
});

export const AgendaItemSchema = z.object({
    date: z.string().min(1, "Tanggal harus diisi"), // Format YYYY-MM-DD
    title: z.string().min(1, "Judul agenda harus diisi"),
    description: z.string().optional(),
    time: z.string().min(1, "Waktu harus diisi"),
});

export const SubProgramSchema = z.object({
    title: z.string().min(1, "Judul sub-program harus diisi"),
    description: z.string().min(1, "Deskripsi sub-program harus diisi"),
    module_url: z.string().optional(),
    image_url: z.string().optional(),
});

export const ProgramSchema = z.object({
    title: z.string().min(1, "Judul program harus diisi"),
    icon_url: z.string().optional(),
    bento_intro: z.array(BentoItemSchema).default([]),
    carousel_images: z.array(z.string().url("URL gambar tidak valid")).default([]),
    sub_programs: z.array(SubProgramSchema).optional(),
    agendas: z.array(AgendaItemSchema).default([]), // For program-specific calendar
});

export const FooterSchema = z.object({
    site_description: z.string().default("Portal resmi Kampung Keluarga Berkualitas (Kampung KB) Bestari, Desa Belimbing, Kabupaten Hulu Sungai Utara."),
    address: z.string().default("Desa Belimbing, Kec. Sungai Pandan\nKabupaten Hulu Sungai Utara\nProvinsi Kalimantan Selatan, 71455"),
    phone: z.string().default("+62 812-3456-7890"),
    email: z.string().default("info@bestaribelimbing.desa.id"),
    social_links: z.object({
        instagram: z.string().url().optional().or(z.literal('')),
        facebook: z.string().url().optional().or(z.literal('')),
        website: z.string().url().optional().or(z.literal('')),
    }).default({}),
});

export const SiteConfigSchema = z.object({
    beranda: BerandaSchema,
    agenda_global: z.array(AgendaItemSchema).default([]),
    programs: z.record(z.string(), ProgramSchema),
    footer: FooterSchema,
});

export type SiteConfig = z.infer<typeof SiteConfigSchema>;
export type BentoItem = z.infer<typeof BentoItemSchema>;
export type AgendaItem = z.infer<typeof AgendaItemSchema>;
export type Program = z.infer<typeof ProgramSchema>;
export type SubProgram = z.infer<typeof SubProgramSchema>;
export type FooterConfig = z.infer<typeof FooterSchema>;
