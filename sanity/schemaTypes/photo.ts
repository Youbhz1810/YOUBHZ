import { defineType } from 'sanity'
export default defineType({
  name: 'photo', title: 'Photo', type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'image', type: 'image', options: { hotspot: true } },
    { name: 'alt', type: 'string' },
    { name: 'description', type: 'text' }
  ],
})
