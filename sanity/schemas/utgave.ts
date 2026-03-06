import { defineField, defineType } from "sanity";

export const utgave = defineType({
    name: "utgave",
    title: "Utgave",
    type: "document",
    fields: [
        defineField({
            name: "coverImage",
            title: "Cover image",
            description: "Her skal det stående bilde være",
            type: "image",
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "forsidebilde",
            title: "Forsidebilde",
            type: "image",
            options: { hotspot: true },
        }),
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule) => Rule.required().min(2),
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 4,
            validation: (Rule) => Rule.required().min(10),
        }),
        defineField({
            name: "redaktor",
            title: "Redaktør",
            type: "string",
            validation: (Rule) => Rule.required().min(2),
        }),
        defineField({
            name: "date",
            title: "Date",
            type: "date",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "pdf",
            title: "PDF",
            type: "file",
            options: {
                accept: "application/pdf",
            },
            validation: (Rule) => Rule.required(),
        }),

        // Praktisk for routing i Next.js (anbefalt)
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "title", maxLength: 96 },
            validation: (Rule) => Rule.required(),
        }),
    ],
});