import "./globals.css";
import Flower from "@/components/layout/Flower";
import localFont from "next/font/local";
import Background from "@/components/layout/Background";
import { Toaster } from "sonner";

const brittanySignature = localFont({
  src: "../assets/GreatVibes-Regular.ttf",
  variable: "--font-brittany-signature",
  display: "swap",
});

const Dancing = localFont({
  src: "../assets/DancingScript-VariableFont_wght.ttf",
  variable: "--font-dancing",
  display: "swap",
});

const Yekan = localFont({
  src: "../assets/Yekan.ttf",
  variable: "--font-Yekan",
  display: "swap",
});

export const metadata = {
  title: "Asmine",
  description: "Creative Designer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${brittanySignature.variable} ${Dancing.variable} ${Yekan.variable}`}
    >
      <body className="antialiased">
        <div className="h-dvh bg-gradient-to-b from-[#A66F7D] via-[#713F4D] to-[#300D1B] overflow-hidden">
          <Background />
          <div className="mt-10">
            <Flower />
          </div>
          <div className="relative h-dvh">
            {children}
            <Toaster position="top-right" richColors dir="rtl" style={{fontFamily:"yekan" , fontSize:"20px"}}/>
          </div>
        </div>
      </body>
    </html>
  );
}
