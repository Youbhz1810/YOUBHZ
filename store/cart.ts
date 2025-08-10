import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Item = {
  id: string
  slug: string
  title: string
  type: 'print'|'digital'
  quantity: number
  unitAmount: number
  variant?: { format?: string; finish?: string; sku?: string }
}

type CartState = {
  items: Item[]
  add: (i: Item) => void
  remove: (id: string, variantKey?: string) => void
  clear: () => void
}

export const useCart = create<CartState>()(persist((set) => ({
  items: [],
  add: (i) => set((s) => {
    const key = i.id + (i.variant?.sku || '')
    const idx = s.items.findIndex(it => it.id + (it.variant?.sku || '') === key)
    if (idx > -1) {
      const copy = [...s.items]; copy[idx].quantity += i.quantity; return { items: copy }
    }
    return { items: [...s.items, i] }
  }),
  remove: (id, variantKey) => set((s) => ({ items: s.items.filter(it => it.id + (it.variant?.sku || '') != id + (variantKey || '')) })),
  clear: () => set({ items: [] }),
}), { name: 'photostore-cart' }))
