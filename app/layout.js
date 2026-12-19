import localFont from "next/font/local";
import "./globals.css";
import Header from "@/component/Header";
import Background from "@/component/Background";
import { Suspense } from "react";
import { Toaster } from "sonner";

const dancingScript = localFont({
  src: "../public/font/DancingScript-VariableFont_wght.ttf",
  variable: "--font-dancing-script",
  weight: "400 700",
  display: "swap",
});

const yekan = localFont({
  src: "../public/font/Yekan.ttf",
  variable: "--font-yekan",
  weight: "400",
  display: "swap",
});

export const metadata = {
  title: "Asmine",
  description: "Designing with feeling",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dancingScript.variable} ${yekan.variable} h-full antialiased`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/decoration/flower.webp"
          fetchPriority="high"
        />
      </head>
      <body className="overflow-hidden">
        <Suspense fallback={<p></p>}>
          <Background />
        </Suspense>
        <Header />
        {children}
        <Toaster
          position="top-center"
          dir="rtl"
          toastOptions={{
            style: {
              fontSize:"16px",
              background: "#835361",
              color: "#fff",
              border: "1px solid #AA7B87",
              fontFamily: "yekan",
            },
            classNames: {
              success: "toast-success",
              error: "toast-error",
            },
          }}
        />
      </body>
    </html>
  );
}
