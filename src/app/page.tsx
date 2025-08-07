import LoginPage from "@/components/Apply";
import { FooterDemo } from "@/components/Foot";
import Header from "@/components/Header";
import PhotoSection from "@/components/MainPhoto";
import Text from "@/components/Text";
import TextGrid from "@/components/TextGrid";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Header />
      <PhotoSection />
      <Text>CONTACT FORM</Text>
      <LoginPage />
      <Text>CONTACT INFO</Text>
      <TextGrid />
      <FooterDemo />
    </main>
  );
}