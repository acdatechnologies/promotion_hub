import type { ReactNode } from "react";

import { Footer } from "./Footer";
import { MotionChrome } from "./MotionChrome";
import { Navbar } from "./Navbar";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <MotionChrome />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
