import { defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons/Tag";

export const car = defineType({
  name: "car",
  title: "Car Listing",
  type: "document",
  icon: TagIcon,
  groups: [
    { name: "listing", title: "Listing", default: true },
    { name: "details", title: "Vehicle Details" },
    { name: "media", title: "Photos" },
  ],
  fields: [
    // --- TITLE & SLUG ---
    defineField({
      name: "title",
      title: "Listing Title",
      type: "string",
      group: "listing",
      description: "e.g., Honda City 5 Seater Car",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "listing",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),

    // --- NEW: AVAILABILITY STATUS ---
    defineField({
      name: "availability",
      title: "Availability Status",
      type: "string",
      group: "listing",
      initialValue: "available", // New cars start as Available
      options: {
        list: [
          { title: "Available", value: "available" },
          { title: "Sold", value: "sold" },
        ],
        layout: "radio", // Makes it easy to click in the Studio
      },
    }),

    // --- BASIC IDENTIFICATION ---
    defineField({
      name: "make",
      title: "Make",
      group: "details",
      type: "string",
      description: "e.g., Audi, Honda",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "model",
      title: "Model",
      group: "details",
      type: "string",
      description: "e.g., A1, Civic",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      group: "details",
      type: "number",
      validation: (Rule) => Rule.required().min(1900),
    }),
    defineField({
      name: "price",
      title: "Price (Euro)",
      group: "listing",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),

    // --- TECHNICAL SPECS ---
    defineField({
      name: "engine",
      title: "Engine",
      type: "string",
    }),
    defineField({
      name: "mileage",
      title: "Mileage",
      type: "number",
    }),
    defineField({
      name: "gearbox",
      title: "Gearbox",
      type: "string",
    }),
    defineField({
      name: "fuelType",
      title: "Fuel Type",
      type: "string",
      options: { list: ["Petrol", "Diesel", "Electric", "Hybrid"] },
    }),

    // --- PHYSICAL DETAILS ---
    defineField({
      name: "bodyType",
      title: "Body Type",
      type: "string",
      options: { list: ["Hatchback", "Sedan", "SUV", "Coupe", "Convertible"] },
    }),
    defineField({
      name: "doors",
      title: "Number of Doors",
      type: "number",
      options: { list: [2, 3, 4, 5] },
    }),
    defineField({
      name: "color",
      title: "Exterior Color",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Listing",
      type: "boolean",
      initialValue: false,
    }),

    // --- MEDIA ---
    defineField({
      name: "images",
      title: "Car Images",
      type: "array",
      group: "media",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      make: "make",
      model: "model",
      year: "year",
      price: "price",
      availability: "availability",
      media: "images.0",
    },
    prepare({ title, make, model, year, price, availability, media }) {
      const vehicle =
        [make, model, year].filter(Boolean).join(" ") || "Untitled vehicle";
      const status = availability === "sold" ? "Sold" : "Available";
      const priceLabel =
        typeof price === "number"
          ? `€${price.toLocaleString("en-IE")}`
          : "Price not set";
      return {
        title: title || vehicle,
        subtitle: `${vehicle} · ${priceLabel} · ${status}`,
        media,
      };
    },
  },
});
