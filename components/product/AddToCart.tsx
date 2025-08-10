'use client'
import { useCart } from '@/store/cart'
export default function AddToCart({ item, children }: { item: any; children?: React.ReactNode }){
  const add = useCart(s => s.add)
  const onClick = () => add(item)
  if(children) return <button onClick={onClick}>{children}</button>
  return <button onClick={onClick} className="mt-4 px-4 py-3 rounded-xl bg-white text-black">Ajouter au panier</button>
}
