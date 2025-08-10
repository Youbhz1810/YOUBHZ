import { defineType } from 'sanity'
export default defineType({
  name: 'product', title: 'Product', type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'photo', type: 'reference', to: [{ type: 'photo' }] },
    { name: 'thumbnail', type: 'image', options: { hotspot: true } },
    { name: 'type', type: 'string', options: { list: ['print', 'digital'] } },
    { name: 'variants', type: 'array', of: [{ type: 'variant' }] },
    { name: 'license', type: 'reference', to: [{ type: 'license' }] },
    { name: 'basePrice', type: 'number' },
    { name: 'description', type: 'text' },
    { name: 'digitalBlobKey', type: 'string' },
    { name: 'active', type: 'boolean', initialValue: true }
  ]
})
