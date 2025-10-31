import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { AppContextProvider } from "@/context/AppContent";

const inter = Inter({
  variable: "--font-Inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Deepseek Clone",
  description: "Talk Moon and Sun",
};

export default function RootLayout({ children }) {
  return (
    
    <ClerkProvider>
      <AppContextProvider>
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
        >{children}</body>
    </html>
          </AppContextProvider>
        </ClerkProvider>
  );
}
