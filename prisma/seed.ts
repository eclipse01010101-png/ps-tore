import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main(){
  const c = await prisma.product.count()
  if(c>0){ console.log('seed exists'); return }
  await prisma.product.createMany({ data: [
    { sku: 'PS5-STD', title: 'PlayStation 5 (Slim) Standard', price: 299999, image: 'https://images.unsplash.com/photo-1606813907291-76e6e35da64d?q=80&w=1600&auto=format&fit=crop', rating:4.9, stock:15, category:'PlayStation', tags: ['4K','Ray Tracing'], description:'SSD 825GB, DualSense included.' },
    { sku: 'DS-WHT', title: 'DualSense Wireless Controller', price: 39999, image: 'https://images.unsplash.com/photo-1618498082410-b4aa22193b38?q=80&w=1600&auto=format&fit=crop', rating:4.7, stock:40, category:'Gamepads', tags: ['Haptic','Adaptive'], description:'Official DualSense controller.' },
    { sku: 'CHARGE-DS', title: 'Charging Station DualSense', price: 24999, image: 'https://images.unsplash.com/photo-1609091224173-53b7e1a3eacd?q=80&w=1600&auto=format&fit=crop', rating:4.5, stock:25, category:'Accessories', tags: ['2 controllers'], description:'Charge two controllers.' }
  ] })
  console.log('seeded')
}
main().finally(()=>process.exit())
