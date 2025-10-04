import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: "pages",
        label: "Pages",
        path: "src/content/pages",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Page Title",
            required: true,
          },
          {
            type: "object",
            name: "blocks",
            label: "Page Sections",
            list: true,
            templates: [
              {
                name: "hero",
                label: "Hero Section",
                fields: [
                  {
                    type: "string",
                    name: "badge",
                    label: "Badge Text",
                  },
                  {
                    type: "string",
                    name: "heroTitle",
                    label: "Headline",
                  },
                  {
                    type: "string",
                    name: "subtitle",
                    label: "Subtitle",
                    ui: {
                      component: "textarea",
                    },
                  },
                  {
                    type: "string",
                    name: "primaryCTA",
                    label: "Primary Button Text",
                  },
                  {
                    type: "string",
                    name: "secondaryCTA",
                    label: "Secondary Button Text",
                  },
                ],
              },
              {
                name: "features",
                label: "Features Section",
                fields: [
                  {
                    type: "string",
                    name: "eyebrow",
                    label: "Eyebrow",
                  },
                  {
                    type: "string",
                    name: "featuresTitle",
                    label: "Title",
                  },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: {
                      component: "textarea",
                    },
                  },
                  {
                    type: "image",
                    name: "image",
                    label: "Feature Image",
                  },
                  {
                    type: "object",
                    name: "items",
                    label: "Feature Items",
                    list: true,
                    fields: [
                      {
                        type: "string",
                        name: "icon",
                        label: "Icon (heroicon name)",
                      },
                      {
                        type: "string",
                        name: "itemTitle",
                        label: "Title",
                      },
                      {
                        type: "string",
                        name: "itemDescription",
                        label: "Description",
                        ui: {
                          component: "textarea",
                        },
                      },
                    ],
                  },
                ],
              },
              {
                name: "cta",
                label: "Call to Action",
                fields: [
                  {
                    type: "string",
                    name: "ctaTitle",
                    label: "Title",
                    ui: {
                      component: "textarea",
                    },
                  },
                  {
                    type: "string",
                    name: "primaryCTA",
                    label: "Primary Button Text",
                  },
                  {
                    type: "string",
                    name: "secondaryCTA",
                    label: "Secondary Button Text",
                  },
                ],
              },
              {
                name: "blog",
                label: "Blog Section",
                fields: [
                  {
                    type: "string",
                    name: "blogTitle",
                    label: "Section Title",
                  },
                  {
                    type: "number",
                    name: "limit",
                    label: "Number of Posts",
                  },
                ],
              },
              {
                name: "team",
                label: "Team Section",
                fields: [
                  {
                    type: "string",
                    name: "teamTitle",
                    label: "Section Title",
                  },
                ],
              },
              {
                name: "partners",
                label: "Partners Section",
                fields: [
                  {
                    type: "string",
                    name: "partnersTitle",
                    label: "Section Title",
                  },
                ],
              },
              {
                name: "testimonials",
                label: "Testimonials Section",
                fields: [
                  {
                    type: "string",
                    name: "testimonialsTitle",
                    label: "Section Title",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "post",
        label: "Blog Posts",
        path: "src/content/posts",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "datetime",
            name: "date",
            label: "Date",
            required: true,
          },
          {
            type: "image",
            name: "image",
            label: "Featured Image",
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
      {
        name: "team",
        label: "Team Members",
        path: "src/content/team",
        fields: [
          {
            type: "string",
            name: "name",
            label: "Name",
            required: true,
          },
          {
            type: "string",
            name: "role",
            label: "Position",
            required: true,
          },
          {
            type: "image",
            name: "image",
            label: "Photo",
            required: true,
          },
          {
            type: "string",
            name: "xUrl",
            label: "X/Twitter URL",
          },
          {
            type: "string",
            name: "linkedinUrl",
            label: "LinkedIn URL",
          },
        ],
      },
    ],
  },
});
