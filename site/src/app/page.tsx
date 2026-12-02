import { Nav } from "@/components/ui/Nav";
import { Hero } from "@/components/sections/Hero";
import { Premise } from "@/components/sections/Premise";
import { Gap } from "@/components/sections/Gap";
import { Chain } from "@/components/sections/Chain";
import { Proof } from "@/components/sections/Proof";
import { Findings } from "@/components/sections/Findings";
import { Exposure } from "@/components/sections/Exposure";
import { Migration } from "@/components/sections/Migration";
import { SystemArchitecture } from "@/components/sections/SystemArchitecture";
import { Close } from "@/components/sections/Close";

/**
 * The page is one argument in nine movements: the deadline is already running (premise),
 * nothing computes it (gap), here is how it can be computed (mechanism), here is the evidence
 * the computation is right (proof), here is what that lets you see (findings), here is the
 * output on a real estate, here is what to do about it (triage), here is how the thing is
 * built, and here is what it cannot tell you.
 *
 * Order matters more than completeness: the proof section has to come before the findings,
 * or the findings are just assertions with charts.
 */
export default function Page() {
  return (
    <main id="top" className="relative">
      <Nav />
      <Hero />
      <Premise />
      <Gap />
      <Chain />
      <Proof />
      <Findings />
      <Exposure />
      <Migration />
      <SystemArchitecture />
      <Close />
    </main>
  );
}
