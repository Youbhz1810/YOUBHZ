import { defineType } from 'sanity'
export default defineType({
  name: 'order', title: 'Order', type: 'document',
  fields: [
    { name: 'stripeId', type: 'string' },
    { name: 'email', type: 'string' },
    { name: 'status', type: 'string', options: { list: ['pending','paid','fulfilled','canceled'] }, initialValue: 'pending' },
    { name: 'items', type: 'array', of: [{ type: 'object', fields: [
      { name: 'title', type: 'string' },
      { name: 'type', type: 'string' },
      { name: 'quantity', type: 'number' },
      { name: 'unitAmount', type: 'number' },
      { name: 'variant', type: 'object', fields: [
        { name: 'format', type: 'string' },
        { name: 'finish', type: 'string' },
        { name: 'sku', type: 'string' },
      ] },
      { name: 'downloadUrl', type: 'url' },
    ]}]},
  ]
})
