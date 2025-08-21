import type {NextApiRequest,NextApiResponse} from 'next'
export default function handler(req:NextApiRequest,res:NextApiResponse){ const {pass}=req.body||{}; if(pass && pass===process.env.ADMIN_PASSWORD) return res.status(200).end(); return res.status(401).end() }
