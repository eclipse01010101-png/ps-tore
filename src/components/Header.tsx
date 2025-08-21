import Link from 'next/link'
import { useCart, cartTotals } from '@/store/cart'
import { formatKZT } from '@/lib/currency'
export default function Header(){ const items = useCart(s=>s.items); const {qty,sum}=cartTotals(items); return (<header className="sticky top-0 bg-white/80 border-b"><div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4"><Link href="/" className="font-semibold">PS.Store</Link><nav className="flex gap-4 text-sm text-slate-600"><Link href="/">Каталог</Link><Link href="/checkout">Оформление</Link><Link href="/admin">Админка</Link></nav><div className="flex-1"/><Link href="/checkout">Корзина: <b>{qty}</b> · <b>{formatKZT(sum)}</b></Link></div></header>) }
