import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
// ⚠️ CHANGED: Use curly braces for named import
import { schemaTypes } from './sanity/schemaTypes'; 

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'tikjg7ls'; // Fallback added
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});