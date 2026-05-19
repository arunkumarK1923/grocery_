import { createFileRoute } from "@tanstack/react-router";
import Storefront from "@/components/Storefront";

export const Route = createFileRoute("/")({
  component: Storefront,
  head: () => ({
    meta: [
      { title: "Verdure — Fresh groceries, delivered" },
      { name: "description", content: "Hand-picked produce, small-batch dairy, and bakery delivered to your door." },
    ],
  }),
});
