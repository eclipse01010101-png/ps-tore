import { create } from 'zustand'
import { persist } from 'zustand/middleware'
type Product = any
type CartItem = { product: Product; qty: number }
type State = { items: Record<string,CartItem>, add:(p:Product,q?:number)=>void, remove:(id:string)=>void, inc:(id:string)=>void, dec:(id:string)=>void, clear:()=>void }
export const useCart = create<State>()(persist((set,get)=>({ items:{}, add:(p,q=1)=>{ const items={...get().items}; const prev=items[p.id]?.qty||0; items[p.id]={product:p,qty:prev+q}; set({items}) }, remove:(id)=>{ const items={...get().items}; delete items[id]; set({items}) }, inc:(id)=>{ const items={...get().items}; if(items[id]) items[id].qty +=1; set({items}) }, dec:(id)=>{ const items={...get().items}; if(items[id]) items[id].qty = Math.max(1, items[id].qty-1); set({items}) }, clear:()=>set({items:{}}) }), { name: 'ps-cart' }))
export function cartTotals(items: Record<string,CartItem>){ const list=Object.values(items); const qty=list.reduce((s,i)=>s+i.qty,0); const sum=list.reduce((s,i)=>s+i.qty*i.product.price,0); return {qty,sum} }
