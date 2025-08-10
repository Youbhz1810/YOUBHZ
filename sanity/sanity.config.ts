import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import schemaTypes from './schemaTypes'
export default defineConfig({
  name: 'default',
  title: 'Photo Store',
  projectId: process.env.SANITY_PROJECT_ID!,
  dataset: process.env.SANITY_DATASET!,
  basePath: '/studio',
  plugins: [deskTool()],
  schema: { types: schemaTypes },
})
