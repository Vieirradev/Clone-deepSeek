// 1. Importe a função que sua versão do Clerk conhece
import { clerkMiddleware } from '@clerk/nextjs/server';

// 2. Exporte essa função
export default clerkMiddleware  ();
export const config = {
  matcher: [
    // ... o seu matcher aqui
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};