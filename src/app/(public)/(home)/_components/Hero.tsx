"use client"
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HeartPulse, UserGroup } from "lucide-react";
import Link from "next/link";
import DriftWall, { type DriftWallItem } from "@/components/DraftWall";

const driftItems: DriftWallItem[] = [
  {
    image: "/postar1.webp",
    title: "Sick women on the hospital bed receving blood.",
  },
  {
    image: "/postar2.webp",
    title: "Paramedical team helping a patient",
  },
  {
    image: "/postar3.webp",
    title: "Man and woman walking in the park",
  },
  {
    image: "/postar4.webp",
    title: "Hospital Emergency",
  },
  {
    image: "/postar5.webp",
    title: "Emergency Service",
  },
  {
    image: "/postar6.webp",
    title: "Emergency Service 2",
  },
  {
    image: "/postar7.webp",
    title: "Emergency Service 3",
  },
  {
    image: "/postar8.webp",
    title: "Emergency Service 4",
  },
  {
    image: "/postar9.webp",
    title: "Emergency Service 5",
  },
  {
    image: "/poster10.webp",
    title: "Emergency Service 6",
  },
  {
    image: "/poster12.webp",
    title: "Emergency Service 8",
  },
  {
    image: "/poster13.webp",
    title: "Emergency Service 9",
  },
];

const stats = [
  {
    id: 1,
    title: "24/7 Emergency Support",
    sub: " Help when it matters most",
  },
  {
    id: 2,
    title: "Verified Donors",
    sub: " Connect with trusted donors",
  },
  {
    id: 3,
    title: "Fast Response",
    sub: "Get help when you need it",
  },
];

export default function HeroSection() {
  return (
    <section className="relative w-full h-dvh min-h-screen overflow-hidden bg-black text-white">
      {/* DriftWall Background */}
      <div className="absolute inset-0 z-0">
        <DriftWall
          className="w-full"
          items={driftItems}
          columns={6}
          tileWidth={300}
          tileHeight={140}
          gap={30}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={200}
          speed={32}
          direction="up"
          variance={0.45}
          parallax={1}
          lift={0}
          fade={0.6}
          dim={0.55}
          overlayColor="#060010"
          radius={14}
          roll={0}
          pauseOnHover={false}
          grayscale={false}
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-20 bg-linear-to-r from-black/25 via-lack/15 to-black/25 md:from-black/40 md:via-lack/30 md:to-black/40 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-30 flex flex-col justify-center items-start h-full container-main pointer-events-none">
        {/* Text Block */}
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-financier text-5xl md:text-6xl lg:text-7xl font-light italic mb-4 md:mb-6"
          >
            Be the reason <br /> someone survives.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-graphik text-white/90 font-light max-w-xl mb-8 md:mb-10 leading-relaxed"
          >
            Every drop matters. Connect with nearby blood donors, request blood
            in an emergency, and help save lives when every second counts.
          </motion.p>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 pointer-events-auto">
            <Button size={"lg"} className="btn-main bg-[#B15A36]">
              <UserGroup />
              <Link href={"/donors"}>Find donors</Link>
            </Button>
            <Button variant={"secondary"} className="btn-sec">
              <HeartPulse />
              <Link href={"/blood-requesters"}>Request blood</Link>
            </Button>
          </div>
        </div>

        <div className="hidden md:flex flex-wrap gap-6 md:gap-12 mt-10">
          {stats.map((stat, i) => (
            <React.Fragment key={stat.id}>
              {i > 0 && (
                <div className="hidden md:block w-px bg-white/30 h-12 self-center" />
              )}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-xl md:text-2xl font-light font-financier">
                  {stat.title}
                </span>
                <span className="text-sm text-white/80 mt-1 font-graphik">
                  {stat.sub}
                </span>
              </motion.div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
