import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import schemaTypes from './sanity/schemaTypes'; 

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'tuw2i9bq';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
  cors: {
    credentials: true,
    origin: ['http://localhost:3000', 'https://localhost:3000']
  },
});