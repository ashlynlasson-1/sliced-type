"use client";

import { useState } from "react";
import SlicedText from "@/components/SlicedText";
import Controls from "@/components/Controls";

export default function Home() {
  const [text, setText] = useState("10.08.26");
  const [slices, setSlices] = useState<1 | 2 | 5>(2);

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center gap-12 p-8">
      <SlicedText text={text} slices={slices} />
      <Controls text={text} setText={setText} slices={slices} setSlices={setSlices} />
    </main>
  );
}
