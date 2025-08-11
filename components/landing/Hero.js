"use client";
import IPhoneFrame from "@/components/landing/IPhoneFrame";
import { motion } from "@/lib/motion";
import Link from "next/link";
import clsx from "clsx";
import { heroSection } from "@/constants";

function Hero() {
  return (
    <motion.section
      id="hero"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-18 bg-(--primary-light)/10 text-(--dark) overflow-hidden"
    >
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0, -100, 0],
            y: [0, -100, 100, 0, 0],
            scale: [1, 1.2, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -120, 80, 0],
            y: [0, 120, -80, 0],
            scale: [1, 0.8, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-br from-emerald-400/15 to-teal-600/15 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, 60, -60, 0],
            y: [0, -80, 60, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10,
          }}
          className="absolute top-1/2 right-1/6 w-48 h-48 bg-gradient-to-br from-pink-400/20 to-rose-600/20 rounded-full blur-3xl"
        />

        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:50px_50px] opacity-30" />
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 py-12 sm:py-16 lg:py-24">
          {/* LEFT: Content */}
          <div className="flex-1 text-center lg:text-left w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto w-full flex justify-center lg:justify-start items-center h-8 md:h-12 mb-4"
            >
              <img src="/misc/wreath-left.webp" className="h-full" />
              <p className="text-lg lg:text-2xl font-black text-gray-500 whitespace-pre mx-2">Editor's Choice</p>
              <img src="/misc/wreath-right.webp" className="h-full" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-roboto font-bold mb-4 sm:mb-6 leading-tight"
            >
              {heroSection.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-(--dark)/70 text-base sm:text-lg mb-6 sm:mb-8 whitespace-pre-wrap max-w-xl mx-auto lg:mx-0"
            >
              {heroSection.subtitle}
            </motion.p>

            {/* Store Buttons + Live */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                {heroSection.googlePlayLink && (
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.app.farahgpt"
                    target="_blank"
                    rel="noopener"
                    className="transition-transform hover:scale-105"
                  >
                    <img src="/stores/google-play.svg" alt="Google Play" className="h-12 sm:h-14" />
                  </Link>
                )}
                {heroSection.appStoreLink && (
                  <Link
                    href="https://apps.apple.com/us/app/farahgpt/id6746275409"
                    target="_blank"
                    rel="noopener"
                    className="transition-transform hover:scale-105"
                  >
                    <img src="/stores/app-store.svg" alt="App Store" className="h-12 sm:h-14" />
                  </Link>
                )}
              </div>

              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="animate-pulse relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <p className="text-sm font-medium">LIVE NOW</p>
              </div>
            </motion.div>
          </div>
          {/* RIGHT: Screenshots */} {/* Desktop: Show all screenshots with layered effect */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="relative flex-1 flex justify-center"
          >
            {heroSection.screenshots.map((src, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: {
                    scale: index > 0 ? 0.9 : 1,
                    opacity: 0,
                    rotate: 0,
                  },
                  visible: {
                    scale: index > 0 ? 0.9 : 1,
                    opacity: 1,
                    rotate: index === 0 ? 0 : index === 1 ? "-30deg" : "30deg",
                  },
                }}
                transition={{
                  stiffness: 150,
                  mass: 0.5,
                  type: "tween",
                  delay: index > 0 ? 0.8 : 0.5,
                }}
                className={clsx(
                  "h-[30rem]",
                  index === 0 && "relative z-20 block",
                  index === 1 && "absolute origin-bottom-left hidden xl:block",
                  index === 2 && "absolute origin-bottom-right hidden xl:block"
                )}
              >
                <IPhoneFrame src={src} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;
