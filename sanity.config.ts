import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {table} from '@sanity/table'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'happy-bar-grill-admin',

  projectId: 'hujxmbmy',
  dataset: 'production',

  plugins: [table(), structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
