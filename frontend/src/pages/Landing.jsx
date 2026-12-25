import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, useState } from "react";
import { Link } from "react-router";
import BlockStage from "../components/blocks/BlockStage.jsx";
import DemoLogin from "../components/DemoLogin.jsx";
import Logo from "../components/Logo.jsx";
import Button from "../components/ui/Button.jsx";
import { prefersLessMotion } from "../utils/motion.js";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Scrolling to a step rearranges the blocks into its formation.
const steps = [
  {
    formation: "members",
    title: "Form your group",
    text: "Open a course, start a group and add classmates by email or student ID. Whoever starts it leads it.",
  },
  {
    formation: "uploadArrow",
    title: "Hand in on OneDrive",
    text: "Every assignment comes with its own OneDrive link. Open it and upload your work there.",
  },
  {
    formation: "tick",
    title: "Acknowledge it",
    text: "Acknowledge your own work, or for group work let your leader do it once for everyone. A second step means nobody does it by accident.",
  },
  {
    formation: "chart",
    title: "See who is done",
    text: "Watch your group's progress fill up. Professors see every group and every student in one place.",
  },
];

export default function Landing() {
  const page = useRef(null);
  const [formation, setFormation] = useState("group");

  useGSAP(
    () => {
      gsap.utils.toArray("[data-formation]").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 65%",
          end: "bottom 65%",
          onToggle: ({ isActive }) => isActive && setFormation(section.dataset.formation),
        });
      });

      if (prefersLessMotion) return;

      // Each word of the headline rises into place, then the text goes back to normal.
      const headline = SplitText.create("h1", { type: "words", mask: "words" });
      gsap.from(headline.words, {
        yPercent: 110,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.07,
        onComplete: () => headline.revert(),
      });
    },
    { scope: page }
  );

  return (
    <div ref={page} className="bg-accent text-chalk">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:absolute md:inset-x-0 md:z-20 md:px-10 md:py-6">
        <Logo />
        <Link to="/login" className="px-2 py-2 text-lg font-semibold underline-offset-4 hover:underline">
          Log in
        </Link>
      </header>

      <main>
        <div className="mx-auto max-w-7xl px-5 md:grid md:grid-cols-[1.1fr_1fr] md:gap-10 md:px-10">
          <div className="sticky top-0 z-10 grid h-[34svh] grid-rows-1 place-items-center self-start bg-accent py-4 md:col-start-2 md:h-svh">
            <BlockStage formation={formation} className="h-full w-full md:h-[75%]" />
          </div>

          <div className="md:col-start-1 md:row-start-1">
            {/* The header floats over the page on wide screens; the top padding keeps the
                headline below it when the window is too short to centre everything. */}
            <section data-formation="group" className="flex min-h-[48svh] flex-col justify-center gap-5 pt-4 md:min-h-svh md:gap-6 md:pt-28 md:pb-12">
              <h1 className="text-[clamp(3.25rem,7.2vw,6.75rem)] leading-[0.92] font-extrabold tracking-[-0.03em]">
                Group work, all in one piece
              </h1>
              <p className="max-w-md text-xl leading-snug md:text-2xl">
                Form a group, hand in on OneDrive, and acknowledge it here. Everyone can see who is done.
              </p>
              <Button as={Link} to="/register" variant="bright" className="self-start px-6 py-3 text-lg">
                Create a student account
              </Button>
              <DemoLogin />
            </section>

            {steps.map((step) => (
              <section
                key={step.formation}
                data-formation={step.formation}
                className={`flex min-h-[62svh] flex-col justify-center gap-4 transition-opacity duration-300 md:min-h-svh ${
                  step.formation === formation ? "" : "opacity-40"
                }`}
              >
                <h2 className="max-w-lg text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.025em]">
                  {step.title}
                </h2>
                <p className="max-w-md text-xl leading-snug md:text-2xl">{step.text}</p>
              </section>
            ))}
          </div>
        </div>

        <section className="relative z-10 bg-marigold text-ink">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-20 md:px-10 md:py-28">
            <h2 className="max-w-3xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
              Your group is waiting for its last piece
            </h2>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button as={Link} to="/register" className="px-6 py-3 text-lg">
                Create a student account
              </Button>
              <p className="text-lg">
                Professor or already registered?{" "}
                <Link to="/login" className="font-semibold underline underline-offset-4">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
