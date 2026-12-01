"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import BentoStorefront from "@/components/BentoStorefront";
import HowToOrder from "@/components/HowToOrder";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import MitraWarung from "@/components/MitraWarung";
import Footer from "@/components/Footer";
import ConfirmOrderModal from "@/components/ConfirmOrderModal";
import { FishCondition, OrderDraft } from "@/data/store";

export default function HomePage() {
  const [condition, setCondition] = useState<FishCondition>("Hidup");
  const [weightKg, setWeightKg] = useState<number>(2);
  const [pendingOrder, setPendingOrder] = useState<OrderDraft | null>(null);

  const handleQuickOrder = () => {
    setPendingOrder({
      condition,
      weightKg,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onQuickOrder={handleQuickOrder} />

      <main className="flex-1">
        <BentoStorefront
          condition={condition}
          setCondition={setCondition}
          weightKg={weightKg}
          setWeightKg={setWeightKg}
          onTriggerOrder={(draft) => setPendingOrder(draft)}
        />
        <HowToOrder />
        <Testimonials />
        <Faq />
        <MitraWarung onQuickOrder={handleQuickOrder} />
      </main>

      <Footer onQuickOrder={handleQuickOrder} />

      <ConfirmOrderModal
        order={pendingOrder}
        onClose={() => setPendingOrder(null)}
      />
    </div>
  );
}
