import type { Metadata } from "next";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { ChatProvider } from "@/context/chat-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhatsApp Web",
  description: "WhatsApp Web UI Clone - A responsive messaging interface",
  icons: {
    icon: "/whatsapp-logo.svg",
    apple: "/whatsapp-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="m-0 overflow-hidden antialiased">
        <ThemeProvider>
          <ChatProvider>{children}</ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
