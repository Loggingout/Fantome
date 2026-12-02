
import type { LucideIcon } from "lucide-react";
import {
  Plane,
  Clapperboard,
  Server,
  Layers3,
  CloudCog,
  CirclePile,
} from "lucide-react";

export interface EcosystemArea {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export const ecosystemAreas: EcosystemArea[] = [
  {
    id: "aviation",
    name: "Aviation",
    shortName: "Aviation",
    description:
      "Technology built for the aviation ecosystem.",
    icon: Plane,
    href: "/aviation",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    shortName: "Entertainment",
    description:
      "Technology and platforms built within the entertainment ecosystem.",
    icon: Clapperboard,
    href: "/entertainment",
  },
  /** 
  {
    id: "advertisement",
    name: "Advertisement",
    shortName: "Advertisement",
    description:
      "Advertisement technology and platforms within the Fantome Technologies ecosystem.",
    icon: CirclePile,
    href: "/",
  },
  */
];



