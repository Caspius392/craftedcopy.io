"use client";
import { HoverEffect } from "./ui/HoverEffect";

interface ServiceItem {
  name: string;
  price: string;
  headline: string;
  slug: string;
  icon: string;
  delivery?: string;
}

export function ServiceGrid({ items }: { items: ServiceItem[] }) {
  return <HoverEffect items={items} />;
}
