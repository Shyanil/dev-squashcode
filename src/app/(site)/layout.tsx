import type { ReactNode } from "react";
import { ThreeRoot } from "@/components/three/ThreeRoot";
import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { MarkReady } from "@/components/layout/MarkReady";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <MarkReady />
      <Cursor />
      <Nav />
      <ThreeRoot>
        <main id="main">{children}</main>
        <Footer />
      </ThreeRoot>
    </>
  );
}
