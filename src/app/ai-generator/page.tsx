import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import AiGeneratorClient from "./AiGeneratorClient";

export const metadata: Metadata = buildMetadata({
  title: "Mehndi Design Finder — Match Your Style",
  description: "Describe the mehndi style you want — bridal, Arabic, Pakistani, minimal — and instantly find matching designs from our gallery. A keyword style-matcher over existing designs, not AI image generation.",
  keywords: ["mehndi design finder", "mehndi style matcher", "find mehndi designs", "bridal mehndi ideas", "arabic mehndi ideas", "henna design ideas"],
  url: "/ai-generator",
});

export default function AiGeneratorPage() {
  return <AiGeneratorClient />;
}
