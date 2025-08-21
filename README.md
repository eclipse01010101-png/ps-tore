# PS.Store (demo)

This is a demo Next.js shop for PlayStation goods. For testing locally:

1. Install dependencies: `npm install`
2. Create `.env` from `.env.example`
3. Generate prisma client: `npx prisma generate`
4. Run migrations: `npx prisma migrate dev --name init`
5. Seed: `npm run seed`
6. Run dev: `npm run dev`

Deploy on Vercel by pushing to GitHub and connecting the repo. Set env vars in Project Settings.
