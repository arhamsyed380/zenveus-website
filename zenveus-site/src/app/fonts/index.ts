import { Urbanist, Sen } from "next/font/google";

export const urbanist = Urbanist({
    subsets: ["latin"],
    display: "swap",
});
export const senFont = Sen({
    display: "swap",
    preload: true,
    weight: ["400", "500", "600", "700", "800"],
    subsets: ["latin", "latin-ext"],
});