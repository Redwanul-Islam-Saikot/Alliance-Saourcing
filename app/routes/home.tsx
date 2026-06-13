import type { Route } from "./+types/home";
import Hero from "../../components/hero";
import Process from "../../components/process";
import Services from "../../components/services";
import Services1 from "../../components/services1";
import Catalog from "../../components/catalog";
import Capabilities from "../../components/capabilities";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ALLIANCE SOURCING BD" },
    
  ];
}

export default function Home() {
  return (
    <>
      <Hero />
      <Process />
      <Services />
      <Services1 />
      <Catalog />
      <Capabilities />
    </>
  );
}
