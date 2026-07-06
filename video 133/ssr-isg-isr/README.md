This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## SSR - Server Rendering
this is default behaviour


## SSG - Static Site Generaton
any content which does not network calls is a static page by default
 ## ISR or ISG  - increament static regeneration
 fetch in next.js cache the respose
 to opt out use:
 ```
export const dynamic = "force-dynamic";

 ```
 however, there are exceptions, fetch request are not cache when :

 - used inside a server action.
 - used inside a route handler that uses the post method 