import { motion, MotionConfig } from "framer-motion";
import GlitchWrapper from "./GlitchWrapper";

const letterReveal = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.1, delay },
});

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col relative overflow-hidden bg-background pt-24 md:pt-32 lg:pt-40">
      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col">
        <MotionConfig reducedMotion="user">
          <div className="flex flex-col relative max-w-5xl mx-auto w-full">
            <div className="flex flex-col items-center justify-center w-full">
              <div className="mb-12 w-full max-w-4xl">
                {/* Terminal kicker */}
                <motion.p
                  className="hero-subtitle mb-8 flex items-center justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  aria-label="~/portfolio whoami"
                >
                  <span className="text-foreground/40">~/portfolio</span>
                  <span className="text-foreground/70">$</span>
                  <span>whoami</span>
                  <span
                    className="inline-block w-2 h-4 bg-foreground animate-pulse"
                    aria-hidden="true"
                  />
                </motion.p>

                {/* First Name with Subtitle */}
                <div className="flex items-baseline gap-1 mb-2 justify-center">
                  <h1 className="hero-name text-foreground flex">
                    <GlitchWrapper text="DEEP" className="flex">
                      {Array.from("DEEP").map((letter, index) => (
                        <motion.span
                          key={index}
                          {...letterReveal(index * 0.1)}
                        >
                          {letter}
                        </motion.span>
                      ))}
                    </GlitchWrapper>
                  </h1>
                  <motion.span
                    className="hero-subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    softwareEngineer
                  </motion.span>
                </div>

                {/* Last Name with Highlight - Responsive Alignment */}
                <div className="flex items-center pl-[37%] md:pl-[clamp(20rem,43vw,26rem)]">
                  <div className="hero-name whitespace-nowrap text-foreground flex">
                    <GlitchWrapper text="LUKHI" className="flex">
                      {Array.from("LUK").map((letter, index) => (
                        <motion.span
                          key={`luk-${index}`}
                          {...letterReveal(0.4 + index * 0.1)}
                        >
                          {letter}
                        </motion.span>
                      ))}
                      <span className="hero-name-highlight flex">
                        {Array.from("HI").map((letter, index) => (
                          <motion.span
                            key={`hi-${index}`}
                            {...letterReveal(0.7 + index * 0.1)}
                          >
                            {letter}
                          </motion.span>
                        ))}
                      </span>
                    </GlitchWrapper>
                  </div>
                  <motion.div
                    className="h-[4px] bg-foreground flex-grow"
                    style={{ marginRight: "-100vw", transformOrigin: "left" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Buttons - Mobile Responsive Layout */}
              <div id="actionbuttons">
                <a
                  id="viewresume"
                  href="/DEEP_LUKHI.pdf"
                  download="DEEP_LUKHI_Resume.pdf"
                  className="action-button"
                >
                  viewResume
                </a>
                <a
                  id="sayhello"
                  href="mailto:deeplukhi11@gmail.com"
                  className="action-button"
                >
                  sayHello
                </a>
              </div>

            </div>
          </div>
        </MotionConfig>
      </div>

      {/* Diagonal Skills Banner */}
      <div className="mt-24 mb-32 relative w-full" aria-label="Skills">
        <div className="relative transform -rotate-3 scale-105 origin-center">
          {/* Shadow Layer */}
          <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2 pointer-events-none" aria-hidden="true" />

          {/* White Card Layer */}
          <div className="relative w-full bg-white border border-black py-6">
            <div className="flex animate-marquee text-black">
              <div className="flex gap-8 items-center whitespace-nowrap px-8">
                <span className="marquee-text">webDevelopment</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">dataStructures</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">algorithms</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">systemDesign</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">cleanCode</span>
                <span className="text-2xl">&lt;&gt;</span>
              </div>
              <div className="flex gap-8 items-center whitespace-nowrap px-8" aria-hidden="true">
                <span className="marquee-text">webDevelopment</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">dataStructures</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">algorithms</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">systemDesign</span>
                <span className="text-2xl">&lt;&gt;</span>
                <span className="marquee-text">cleanCode</span>
                <span className="text-2xl">&lt;&gt;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;