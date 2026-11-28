// src/data/projects.ts
// Projects appear on the portfolio in the order listed here.
import type { ProjectItem } from "@/types"

export const projects: ProjectItem[] = [
  {
    title: "TRUCK-CARGO",
    role: "Full-stack Developer",
    description:
      "A freight booking marketplace for JET Logistics. Shippers can post loads or request a truck, and transporters can list available trucks or make offers. Both can track bookings from confirmation to delivery.",
    image: "/images/projects/truck-cargo.webp",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB"],
    featured: true,
  },
  {
    title: "Study Room Booking",
    role: "Full-stack Developer",
    description:
      "StudySpace lets students find and reserve campus study rooms by the hour. It prevents overlapping reservations and gives administrators a dashboard to manage rooms and bookings.",
    image: "/images/projects/study-room-booking.png",
    tech: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS"],
    featured: true,
  },
  {
    title: "BookMyRoom",
    role: "Full-stack Developer",
    description:
      "A room-booking application built end-to-end. React + TypeScript on the front, Express + MongoDB on the back. JWT auth, image uploads, eSewa payments with signed callbacks, owner dashboard with aggregation stats, and abandoned-booking cron.",
    image: "/images/projects/book_my_room.png",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind",
      "shadcn/ui",
      "React Query",
    ],
    liveUrl: "https://your-bookmyroom.vercel.app",
    sourceUrl: "https://github.com/your-username/bookmyroom",
    featured: true,
  },
  {
    title: "Developer Portfolio",
    role: "Frontend Developer",
    description:
      "This site. A single-page portfolio built with Vite, React and shadcn/ui, with dark and light themes, a Gmail-based contact form, and hosted for free on Firebase.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&auto=format&fit=crop",
    tech: ["Vite", "React", "TypeScript", "Tailwind", "shadcn/ui", "Firebase"],
    liveUrl: "https://bikashbaral80.com.np/",
    sourceUrl: "https://github.com/Bikash45350/bikash-portfolio",
    featured: true,
  },
]
