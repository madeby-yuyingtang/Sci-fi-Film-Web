import type { Metadata } from "next";
import SymposiumProgramme from "@/components/SymposiumProgramme";

export const metadata: Metadata = {
  title: "Symposium Programme · New Impossibilities | FUTURE CIVILIZATION",
  description: "8 January 2027 · 12:30–16:30 GMT · Imperial College London. New Impossibilities: Human–AI Co-Creation in Filmmaking and Beyond.",
};

export default function ProgrammePage() {
  return <main><SymposiumProgramme /></main>;
}
