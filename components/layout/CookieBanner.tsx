'use client'
import { useEffect, useState } from 'react'
export function CookieBanner(){
  const [visible, setVisible] = useState(false)
  useEffect(()=>{ if (!localStorage.getItem('cookie-consent')) setVisible(true) },[])
  if(!visible) return null
  return (
    <div className="fixed bottom-4 inset-x-4 z-50 rounded-xl bg-white text-black p-4 shadow-xl">
      <p className="text-sm">Nous utilisons des cookies. Voir <a href="/legal/cookies" className="underline">Politique cookies</a>.</p>
      <div className="mt-3 flex gap-2">
        <button onClick={()=>{localStorage.setItem('cookie-consent','necessary'); setVisible(false)}} className="px-3 py-2 rounded-lg bg-black text-white">Essentiels</button>
        <button onClick={()=>{localStorage.setItem('cookie-consent','all'); setVisible(false)}} className="px-3 py-2 rounded-lg border">Tout accepter</button>
      </div>
    </div>
  )
}
