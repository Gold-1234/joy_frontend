import { ReactNode } from "react";
import "./globals.css";

// 1. Import the LiveKit component styles
import '@livekit/components-styles';

export const metadata = {
  title: "Joy",
  description: "A voice-based AI companion for kids",
};

export default function RootLayout({ children } : { children : ReactNode }) {
  return (
    // 2. The rest of your file remains the same
    <html lang="en" data-theme="cupcake">
      <body>{children}</body>
    </html>
  );
}