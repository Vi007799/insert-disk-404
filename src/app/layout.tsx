import type { Metadata, Viewport } from "next";
import RegisterSW from "../components/RegisterSW";
import "./globals.css";

export const metadata: Metadata = {
  title: "C:\\FAMILY",
  description: "The last desktop computer in the world, still running.",
};
export const viewport: Viewport = { themeColor: "#12120e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
