import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Jost } from "next/font/google";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",     // helps prevent layout shifts
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio",
  description: "Welcome to my projects!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="navbar">
          <ul className="name">
            <li className={jost.variable}><h2>David Baker</h2></li>
          </ul>
          <ul className="nav-list">
            <li className={jost.variable}><a href="/">Home</a></li>
            <li className={jost.variable}><a href="pages/about.js">About</a></li>
            <li className={jost.variable}><a href="pages/projects.js">Projects</a></li>
            <li className={jost.variable}><a href="pages/contact.js">Contact</a></li>
          </ul>
        </div>
        {children}
      </body>
    </html>
  );
}
