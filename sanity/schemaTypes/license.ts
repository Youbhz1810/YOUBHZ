import { defineType } from 'sanity'
export default defineType({
  name: 'license', title: 'Digital License', type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'price', type: 'number' },
    { name: 'usage', type: 'text' },
  ],
})
