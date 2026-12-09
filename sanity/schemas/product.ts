import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Product",
  type: "document",
  icon: () => "🌾",
  groups: [
    {
      name: "general",
      title: "General Info",
      default: true,
      icon: () => "📝",
    },
    {
      name: "media",
      title: "Media & Images",
      icon: () => "🖼️",
    },
    {
      name: "content",
      title: "Detailed Content",
      icon: () => "📄",
    },
    {
      name: "packaging",
      title: "Packaging & Storage",
      icon: () => "📦",
    },
    {
      name: "specs",
      title: "Specifications",
      icon: () => "📊",
    },
    {
      name: "seo",
      title: "SEO & Social",
      icon: () => "🔍",
    },
  ],
  fields: [
    // ─── General Group ────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Product Title",
      type: "string",
      group: "general",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "general",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "general",
      options: {
        list: [
          { title: "Maize or Corn Products", value: "Maize or Corn Products" },
          { title: "Rice Products", value: "Rice Products" },
          { title: "Other Products", value: "Other Products" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description (Card Preview)",
      type: "text",
      group: "general",
      rows: 2,
      description:
        "Brief one-liner shown on product listing cards (120–160 chars recommended)",
      validation: (Rule) =>
        Rule.max(200).warning("Keep short descriptions under 200 characters"),
    }),
    defineField({
      name: "description",
      title: "Description (Main Intro)",
      type: "text",
      group: "general",
      rows: 4,
      description:
        "Main introductory paragraph shown at the top of the product detail page",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags & Highlights",
      type: "array",
      group: "general",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      group: "general",
      description: "Toggle on to highlight this product on the home landing page",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "general",
      description:
        "Controls the display order within the category (lower numbers appear first)",
      initialValue: 100,
    }),

    // ─── Media Group ──────────────────────────────────────────────
    defineField({
      name: "image",
      title: "Product Image (Sanity CDN)",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt Text",
          description: "Describe the image for accessibility and SEO",
        },
      ],
    }),
    defineField({
      name: "imageUrl",
      title: "External Image URL",
      type: "url",
      group: "media",
      description:
        "Alternative: paste an external image URL (used if no Sanity image is uploaded)",
    }),
    defineField({
      name: "alt",
      title: "Image Alt Text (Legacy)",
      type: "string",
      group: "media",
      description: "Alt text for external image URL",
    }),

    // ─── Detailed Content Group ───────────────────────────────────
    defineField({
      name: "longDescription",
      title: "Long Description (Rich Text)",
      type: "array",
      group: "content",
      description:
        "Extended product description with headings, lists, and bold text shown on the detail page body",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 3", value: "h3" },
            { title: "Heading 4", value: "h4" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "applications",
      title: "Applications & Use Cases",
      type: "array",
      group: "content",
      description:
        'Feed segments and animal types this product serves (e.g., "Dairy Cattle", "Poultry", "Aquafeed")',
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "benefits",
      title: "Key Benefits",
      type: "array",
      group: "content",
      description:
        "Highlight cards showing why this product is the premium choice",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Benefit Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Benefit Description",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "description" },
          },
        },
      ],
    }),
    defineField({
      name: "comparisonTable",
      title: "Comparison Table (vs Traditional Sources)",
      type: "array",
      group: "content",
      description:
        "Row-by-row comparison of this product against traditional protein/feed sources",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "parameter",
              title: "Parameter / Point of Difference",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "thisProduct",
              title: "This Product",
              type: "text",
              rows: 2,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "traditional",
              title: "Traditional Source",
              type: "text",
              rows: 2,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: "parameter" },
          },
        },
      ],
    }),
    defineField({
      name: "relatedProducts",
      title: "Related Products",
      type: "array",
      group: "content",
      description: "Link to other products that pair well or complement this one",
      of: [
        {
          type: "reference",
          to: [{ type: "product" }],
        },
      ],
    }),

    // ─── Packaging & Storage Group ────────────────────────────────
    defineField({
      name: "appearance",
      title: "Appearance",
      type: "string",
      group: "packaging",
      description:
        'Visual description of the product (e.g., "Golden yellow granular meal")',
    }),
    defineField({
      name: "packaging",
      title: "Packaging Details",
      type: "text",
      group: "packaging",
      rows: 3,
      description:
        'Available bag sizes, bulk options (e.g., "50 kg PP bags, jumbo bags, bulk tanker")',
    }),
    defineField({
      name: "shelfLife",
      title: "Shelf Life",
      type: "string",
      group: "packaging",
      description: 'e.g., "6–12 months when stored in cool, dry conditions"',
    }),
    defineField({
      name: "storageInstructions",
      title: "Storage Instructions",
      type: "text",
      group: "packaging",
      rows: 2,
      description:
        'e.g., "Store in a cool, dry place away from direct sunlight. Keep bags sealed."',
    }),

    // ─── Specifications Group ─────────────────────────────────────
    defineField({
      name: "specifications",
      title: "Specifications & Lab Values",
      type: "array",
      group: "specs",
      description:
        "Nutritional breakdown, e.g. Protein, Moisture, Fiber, Energy, Ash, TDN",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "key",
              title: "Parameter Name (e.g. Crude Protein)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "value",
              title: "Specification Value (e.g. 28–30%)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "note",
              title: "Why It Matters (optional)",
              type: "string",
              description:
                "Brief explanation shown in the 3rd column of the specs table",
            }),
          ],
          preview: {
            select: { title: "key", subtitle: "value" },
          },
        },
      ],
    }),

    // ─── SEO Group ────────────────────────────────────────────────
    defineField({
      name: "seo",
      title: "SEO Metadata Overrides",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [
        { field: "category", direction: "asc" },
        { field: "order", direction: "asc" },
      ],
    },
    {
      title: "Title (A–Z)",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
    },
  },
});
