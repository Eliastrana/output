import { defineConfig } from 'sanity'
import { visionTool } from '@sanity/vision'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemas'
import structure from './structure'

export default defineConfig({
  name: 'default',
  title: 'Sneii Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.SANITY_API_VERSION || '2025-01-01',
  basePath: '/sanity',
  plugins: [visionTool(), structureTool({ structure })],
  schema: { types: schemaTypes },
})
