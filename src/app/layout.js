import dns from "node:dns"
dns.setServers(['8.8.8.8', '8.8.8.4'])
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navber from "@/components/shares/Navber";
import Footer from "@/components/shares/Footer";
import ToastProvider from "@/components/shares/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

 export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
}); 
const poppins = Poppins({
  variable:"--font-poppins",
  subsets:["latin"],
  weight:["400","500","600","700"]
})

export const metadata = {
  title: "Skillsphere",
  description: "Course Web site",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme = "light"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${poppins.className} min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased`}>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
