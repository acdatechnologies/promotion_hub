import type { ReactNode } from "react";

import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { MotionChrome } from "./MotionChrome";
import { Navbar } from "./Navbar";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <MotionChrome />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
