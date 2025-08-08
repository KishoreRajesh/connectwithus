// app/page.tsx
"use client"; // Required for Framer Motion in Next.js 13+
import { motion } from "framer-motion";
import LoginPage from "@/components/Apply";
import { FooterDemo } from "@/components/Foot";
import Header from "@/components/Header";
import PhotoSection from "@/components/MainPhoto";
import Text from "@/components/Text";
import TextGrid from "@/components/TextGrid";

// 1. Define proper variants (outside component)
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger effect between children
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      viewport={{ once: true }}
    >
      <motion.div variants={item}>
        <Header />
      </motion.div>
      
      <motion.div variants={item}>
        <PhotoSection />
      </motion.div>
      
      <motion.div variants={item}>
        <Text>CONTACT FORM</Text>
      </motion.div>
      
      <motion.div variants={item}>
        <LoginPage />
      </motion.div>
      
      <motion.div variants={item}>
        <Text>CONTACT INFO</Text>
      </motion.div>
      
      <motion.div variants={item}>
        <TextGrid />
      </motion.div>
      
      <motion.div variants={item}>
        <FooterDemo />
      </motion.div>
    </motion.main>
  );
}