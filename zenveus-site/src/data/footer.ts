import { FooterLink } from "@/types/footer";

export const footerLinks: FooterLink[] = [
    {
        title: "What We Do",
        links: [
            { label: "About Us", href: "/about-us" },
            { label: "Our Services", href: "/web-app-development" },
            // { label: "Testimonials", href: "/testimonials" },
        ]
    },
    {
        title: "Quick Links",
        links: [
            { label: "Careers", href: "/careers" },
            // { label: "Blog", href: "/blog" },
            { label: "FAQs", href: "/faqs" },
            { label: "Contact Us", href: "/contact-us" },
        ]
    }
];

export const contactInfo = {
    email: "info@zenveus.com",
    phone: "+92 341 0998962"
};