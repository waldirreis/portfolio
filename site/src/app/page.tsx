import { CaseBI, CaseERP, CaseTCD, Contato, Hero, Nav, PowerUp, Trajetoria } from "@/components/sections/Sections";
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PowerUp />
        <CaseBI />
        <CaseTCD />
        <CaseERP />
        <Trajetoria />
        <Contato />
      </main>
    </>
  );
}
