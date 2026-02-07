import Development from "../components/icons/Development"; // Import the relevant icons
import Aws from "../components/icons/Aws"; // Import the relevant icons
import Design from "../components/icons/Design"; // Import the relevant icons

export interface Service {
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>; // Define the Icon type
}

export const services: Service[] = [
  {
    title: "Web & Mobile App Development",
    description: "Your vision, our code! We build sleek, high-performing websites and mobile apps that make your brand unforgettable and your users hooked!",
    Icon: Development, // Assign the icon
  },
  {
    title: "Aws Cloud Services",
    description: "Get cloud-ready with AWS—flexible solutions that grow with you!",
    Icon: Aws, // Assign the icon
  },
  {
    title: "UI/UX & Graphic Design",
    description: "Design that dazzles—transforming users into fans with every click!",
    Icon: Design, // Assign the icon
  },
];
