import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { Mission } from "@/types/space";

const missions: Mission[] = [
  {
    id: "artemis-ii",
    name: "Artemis II",
    date: "2027-04-01",
    destination: "Lunar Flyby",
    status: "Planned",
    progress: 72,
    vehicle: "Orion spacecraft",
    description:
      "The first crewed mission in the Artemis campaign will send astronauts around the Moon and return them safely to Earth.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
    crew: [
      "Reid Wiseman",
      "Victor Glover",
      "Christina Koch",
      "Jeremy Hansen",
    ],
  },
  {
    id: "mars-odyssey",
    name: "Mars Odyssey",
    date: "2026-12-28",
    destination: "Mars Orbit",
    status: "Active",
    progress: 86,
    vehicle: "Odyssey Orbiter",
    description:
      "An orbital science mission mapping the Martian surface and monitoring the planet's environment.",
    image:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    crew: ["Mission Operations Team"],
  },
  {
    id: " europa-cl ipper".trim(),
    name: "Europa Clipper",
    date: "2026-11-14",
    destination: "Jupiter / Europa",
    status: "Active",
    progress: 58,
    vehicle: "Europa Clipper Probe",
    description:
      "A deep-space mission studying Jupiter's icy moon Europa and its potential habitability.",
    image:
      "https://images.unsplash.com/photo-1614732484003-ef9881555dc3?w=900",
    crew: ["JPL Science Team"],
  },
  {
    id: "voyager-next",
    name: "Voyager Next",
    date: "2028-06-12",
    destination: "Interstellar Space",
    status: "Planned",
    progress: 24,
    vehicle: "Deep Space Explorer",
    description:
      "A conceptual next-generation probe designed to study the outer heliosphere.",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
    crew: ["Research Division"],
  },
  {
    id: "iss-expedition-73",
    name: "ISS Expedition 73",
    date: "2026-08-01",
    destination: "Low Earth Orbit",
    status: "Active",
    progress: 93,
    vehicle: "International Space Station",
    description:
      "A long-duration orbital expedition focused on research, technology and international cooperation.",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900",
    crew: ["Anne McClain", "Nikolai Chub"],
  },
  {
    id: "solar-orbiter",
    name: "Solar Orbiter",
    date: "2026-10-05",
    destination: "Solar Orbit",
    status: "Active",
    progress: 67,
    vehicle: "Solar Orbiter Probe",
    description:
      "Observing the Sun from a unique orbit to understand solar activity and the heliosphere.",
    image:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=900",
    crew: ["ESA Operations"],
  },
  {
    id: "dragonfly",
    name: "Dragonfly",
    date: "2028-07-01",
    destination: "Titan",
    status: "Planned",
    progress: 41,
    vehicle: "Dragonfly Rotorcraft",
    description:
      "A rotorcraft lander mission planned to explore the chemistry and geology of Saturn's moon Titan.",
    image:
      "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=900",
    crew: ["Applied Physics Laboratory"],
  },
  {
    id: "earthcare",
    name: "EarthCARE",
    date: "2026-09-19",
    destination: "Earth Orbit",
    status: "Active",
    progress: 100,
    vehicle: "EarthCARE Satellite",
    description:
      "A joint Earth observation mission measuring clouds, aerosols and radiation.",
    image:
      "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=900",
    crew: ["ESA / JAXA Team"],
  },
  {
    id: "lunar-gateway",
    name: "Lunar Gateway",
    date: "2029-02-10",
    destination: "Lunar Orbit",
    status: "Planned",
    progress: 18,
    vehicle: "Gateway Station",
    description:
      "A planned outpost supporting sustained human and robotic exploration around the Moon.",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900",
    crew: ["International Partner Teams"],
  },
  {
    id: "hubble- servicing",
    name: "Hubble Servicing",
    date: "2026-05-20",
    destination: "Low Earth Orbit",
    status: "Completed",
    progress: 100,
    vehicle: "Crewed Service Vehicle",
    description:
      "A completed servicing simulation focused on extending the life of a space telescope.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
    crew: ["Flight Support Team"],
  },
  {
    id: "bepicolombo",
    name: "BepiColombo",
    date: "2026-12-30",
    destination: "Mercury",
    status: "Active",
    progress: 79,
    vehicle: "Mercury Transfer Module",
    description:
      "A joint mission studying Mercury's composition, magnetic field and interior structure.",
    image:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
    crew: ["ESA / JAXA Team"],
  },
  {
    id: "pioneer-vision",
    name: "Pioneer Vision",
    date: "2030-03-15",
    destination: "Asteroid Belt",
    status: "Planned",
    progress: 9,
    vehicle: "Autonomous Probe",
    description:
      "A proposed technology demonstrator for autonomous navigation in deep space.",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
    crew: ["Advanced Concepts Group"],
  },
];

export async function getMissions() {
  "use cache";

  cacheLife("hours");
  cacheTag("missions");

  return missions;
}

export async function getMission(id: string) {
  "use cache";

  cacheLife("hours");
  cacheTag("missions", `mission-${id}`);

  return missions.find((m) => m.id === id);
}

export async function getCrew() {
  "use cache";

  cacheLife("hours");
  cacheTag("crew");

  return [
    {
      name: "Reid Wiseman",
      country: "USA",
      role: "Commander",
      agency: "NASA",
    },
    {
      name: "Victor Glover",
      country: "USA",
      role: "Pilot",
      agency: "NASA",
    },
    {
      name: "Christina Koch",
      country: "USA",
      role: "Mission Specialist",
      agency: "NASA",
    },
    {
      name: "Jeremy Hansen",
      country: "Canada",
      role: "Mission Specialist",
      agency: "CSA",
    },
    {
      name: "Anne McClain",
      country: "USA",
      role: "Flight Engineer",
      agency: "NASA",
    },
    {
      name: "Samantha Cristoforetti",
      country: "Italy",
      role: "Commander",
      agency: "ESA",
    },
  ];
}

export async function getSatellites() {
  "use cache";

  cacheLife("hours");
  cacheTag("satellites");

  return [
    {
      name: "Hubble Space Telescope",
      orbit: "Low Earth Orbit",
      status: "Operational",
      country: "USA",
    },
    {
      name: "Sentinel-2A",
      orbit: "Sun-synchronous",
      status: "Operational",
      country: "EU",
    },
    {
      name: "GPS IIF-12",
      orbit: "Medium Earth Orbit",
      status: "Operational",
      country: "USA",
    },
    {
      name: "NOAA-20",
      orbit: "Polar Orbit",
      status: "Standby",
      country: "USA",
    },
    {
      name: "Landsat 9",
      orbit: "Sun-synchronous",
      status: "Operational",
      country: "USA",
    },
    {
      name: "Himawari-9",
      orbit: "Geostationary",
      status: "Operational",
      country: "Japan",
    },
  ];
}