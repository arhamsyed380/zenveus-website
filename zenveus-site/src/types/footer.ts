export interface FooterLink {
    title: string;
    links: Array<{
        label: string;
        href: string;
    }>;
}

export interface ContactInfo {
    email: string;
    phone: string;
} 