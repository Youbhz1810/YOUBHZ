import { defineType } from 'sanity'
export default defineType({
  name: 'variant', title: 'Print Variant', type: 'object',
  fields: [
    { name: 'format', type: 'string' },
    { name: 'finish', type: 'string' },
    { name: 'price', type: 'number' },
    { name: 'sku', type: 'string' },
    { name: 'stock', type: 'number' },
  ]
})
