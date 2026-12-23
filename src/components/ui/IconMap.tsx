import React from "react";
import {
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Factory,
  Globe,
  HeartPulse,
  Landmark,
  Leaf,
  Lock,
  MonitorPlay,
  Server,
  ShieldCheck,
  ShoppingBag,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";

const SERVICE_ICONS = {
  server: Server,
  code: Code2,
  globe: Globe,
  monitor: MonitorPlay,
  cpu: Cpu,
  factory: Factory,
  cloud: Cloud,
  compass: Compass,
};

const INDUSTRY_ICONS = {
  landmark: Landmark,
  train: TrainFront,
  factory: Factory,
  heartPulse: HeartPulse,
  shoppingBag: ShoppingBag,
  building: Building2,
  utensils: UtensilsCrossed,
};

const CERT_ICONS = {
  shield: ShieldCheck,
  leaf: Leaf,
  server: Server,
  lock: Lock,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: keyof typeof SERVICE_ICONS;
  className?: string;
}) {
  const Icon = SERVICE_ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function IndustryIcon({
  name,
  className,
}: {
  name: keyof typeof INDUSTRY_ICONS;
  className?: string;
}) {
  const Icon = INDUSTRY_ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function CertIcon({
  name,
  className,
}: {
  name: keyof typeof CERT_ICONS;
  className?: string;
}) {
  const Icon = CERT_ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}
