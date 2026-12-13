import type { ReactNode } from "react";

import { Footer } from "./Footer";
import { GlobalMeetingBackground } from "./GlobalMeetingBackground";
import { MotionChrome } from "./MotionChrome";
import { Navbar } from "./Navbar";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <GlobalMeetingBackground />
      <MotionChrome />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
