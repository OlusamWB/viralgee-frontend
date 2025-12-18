import "./globals.css";
import ReduxProvider from "@/store/provider";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Viral Gee",
  description: "Viral content ideas and rewrites that just works.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-outfit">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
