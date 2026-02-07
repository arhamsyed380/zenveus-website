interface TimelineCard {
  year: string;
  title: string;
  description: string;
  imageSrc: string;
}

export const timelineData: TimelineCard[] = [
  {
    year: "2020",
    title: "Inception",
    description: "Started part-time from a small co-working space",
    imageSrc: "/images/our-story/inception.png"
  },
  {
    year: "2021",
    title: "Full-Time",
    description: "First office location & full-time focus",
    imageSrc: "/images/our-story/full-time.png"
  },
  {
    year: "2022",
    title: "Partnerships",
    description: "Improved processes to generate value to our long-term partners",
    imageSrc: "/images/our-story/partnership.png"
  },
  {
    year: "2023",
    title: "Growth",
    description: "Bigger partnerships, team of engineers & streamlined processes",
    imageSrc: "/images/our-story/growth.png"
  },
  {
    year: "2024",
    title: "Growth",
    description: "Bigger partnerships, team of engineers & streamlined processes",
    imageSrc: "/images/our-story/growth-2.png"
  },
  {
    year: "2025",
    title: "Scaling Smart",
    description: "Now powering dozens of startups and scaleups worldwide and getting warmed up.",
    imageSrc: "/images/our-story/growth-2.png"
  }
];

export default timelineData;
