export interface Invention {
  id: number;
  name: string;
  year: number;
  description: string;
  themeColor: string;
  bgSeed: string;
}

export const INVENTIONS: Invention[] = [
  {
    id: 10,
    name: "Google Search",
    year: 1998,
    description: "PageRank, global information access.",
    themeColor: "#4285F4",
    bgSeed: "search-algo"
  },
  {
    id: 9,
    name: "Gmail",
    year: 2004,
    description: "1GB free storage, redefined email usability.",
    themeColor: "#EA4335",
    bgSeed: "email-tech"
  },
  {
    id: 8,
    name: "Android OS",
    year: 2008,
    description: "Open ecosystem, foundation of smartphone revolution.",
    themeColor: "#34A853",
    bgSeed: "mobile-os"
  },
  {
    id: 7,
    name: "Google Maps",
    year: 2005,
    description: "Real-time navigation and satellite imagery.",
    themeColor: "#FBBC05",
    bgSeed: "navigation"
  },
  {
    id: 6,
    name: "YouTube",
    year: 2006,
    description: "Global video platform, transformed content economy.",
    themeColor: "#FF0000",
    bgSeed: "media-stream"
  },
  {
    id: 5,
    name: "Google Cloud (GCP)",
    year: 2008,
    description: "Enterprise backbone for AI and storage.",
    themeColor: "#4285F4",
    bgSeed: "server-cloud"
  },
  {
    id: 4,
    name: "Google AI / Gemini",
    year: 2023,
    description: "Advanced generative models and reasoning.",
    themeColor: "#8E75FF",
    bgSeed: "neural-net"
  },
  {
    id: 3,
    name: "Google Earth",
    year: 2001,
    description: "3D planet visualization for planning and studies.",
    themeColor: "#4285F4",
    bgSeed: "planet-data"
  },
  {
    id: 2,
    name: "Google Ads",
    year: 2000,
    description: "Target advertising, modern digital economy.",
    themeColor: "#34A853",
    bgSeed: "ad-network"
  },
  {
    id: 1,
    name: "Waymo",
    year: 2009,
    description: "Advanced autonomous vehicle systems and AI mobility.",
    themeColor: "#00BBD4",
    bgSeed: "autonomous"
  }
];
