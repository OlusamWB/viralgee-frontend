import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

import Hero from "@/components/marketing/Hero";
import WhatYoureBuilding from "@/components/marketing/WhatYoureBuilding";
import FiveTools from "@/components/marketing/FiveTools";
import Production from "@/components/marketing/Production";

export default function Page() {
  return (
    <main className="min-h-screen bg-bg text-ink flex flex-col">
      <Navbar />

      <Hero />
      <WhatYoureBuilding />
      <FiveTools />
      <Production />

      <Footer />
    </main>
  );
}
