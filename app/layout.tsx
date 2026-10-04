import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sun Enterprises | Prefab & Fast-Track Construction, Hyderabad",
  description: "Fast-track prefabricated structures, Aerocon and Visaka panel systems, PEB sheds, mezzanine floors and turnkey dry construction across India since 2008.",
  keywords: ["prefab construction Hyderabad", "Aerocon panels", "Visaka panels", "PEB sheds", "mezzanine flooring", "Sun Enterprises Hyderabad"],
  openGraph: {
    title: "Sun Enterprises — Built Fast. Built Right.",
    description: "Prefab structures and dry construction delivered across India since 2008.",
    type: "website",
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
