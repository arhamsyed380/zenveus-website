export type CASESTUDIES = {
  id: string;
  label: string;
  path: string;
  imgSrc: string;
  imgSrc2: string;
  downloads: string;
  desc: string;
  details: {
    projOverview?: {};
    keyFeatures?: {};
    projKeyComp?: {};
    bAnalysis?: {};
    cAnalysis?: {};
    tandlaunch?: {};
    fresult?: {};
    eMap?: {};
    userPersona?: {};
    bIdentitydSystem?: {};
    pPoints?: {};
    cLessons?: {};
    uiDesign?: {};
    fDeliverable?: {};
    cTestimonial?: {};
  };
};

export const caseStudies: CASESTUDIES[] = [
  {
    id: "1",
    label: "Kayna Embedded Insurance",
    path: "case-studies/1",
    imgSrc: "/Frame 18.png",
    imgSrc2: "/Kayna Slide 1.png",
    downloads: "1.5k+",
    desc: "Kayna is the game-changer that connects insurance carriers, brokers, and digital platforms to deliver insurance products customers actually need. ",
    details: {
      projOverview: {
        text: "We created a platform that helps businesses open new revenue channels by embedding insurance into their existing systems. It’s a smart, data-driven tool that makes getting quotes, renewals, and handling claims simple and straightforward. Kayna makes insurance more accessible, giving both businesses and customers a smoother, smarter experience.",
        serviceWeProvide: [
          "UI/UX Design",
          "Web Development",
          "AWS Cloud Services",
        ],
      },
      bAnalysis: {
        title: "Problems Finding",
        text: "In the Problems Finding section, we identify the key challenges that Kayna aimed to solve in the insurance industry.",
        img: "/Kayna Slide 14.png",
        title2: "Solution",
        text2:
          "In the Solutions section, we outline the strategies and innovations that Kayna implemented to tackle the identified challenges.",
        img2: "/Kayna Slide 14 (1).png",
      },
      cAnalysis: {
        text: "We looked at the competition to see where Kayna could do things better—where we could stand out and deliver more value for both platforms and their users.",
        img: "/Kayna Slide 16.png",
      },
      eMap: {
        text: "Visual tools used to understand the thoughts, feelings, needs and motivations of a target audience",
        img: "/Kayna Slide 15.png",
      },
      bIdentitydSystem: {
        img: "/Kayna Slide 2.png",
        title2: "Colors",
        text2:
          "For Kayna, we used a bold and professional color palette that communicates trust and innovation. The combination of dark blues and red creates a sense of reliability, while the lighter accents bring a fresh, modern touch to the design.",
        img2: "/Kayna Slide 9.png",
        title3: "Typography",
        text3:
          "We selected Montserrat for its clean, modern, and highly readable design. It gives the website a professional feel while ensuring clarity across different devices, enhancing the user experience without overwhelming the content.",
        img3: "/Kayna Slide 8.png",
      },
      tandlaunch: {
        title:
          "Once the website was built  we fully tested it using multiple browsers, mobile devices, laptops, and desktops",
        text: "After building the Kayna platform from the ground up, we didn’t just cross our fingers and hope it worked—we tested it, thoroughly. We ran multiple tests across a variety of browsers, devices, and screen sizes, including mobile phones, tablets, laptops, and desktops. Our goal? To make sure no user—no matter how they accessed the site—would face issues. From performance to functionality, everything was double-checked. And once we were sure everything was running like clockwork, we launched it, with confidence that it would provide an exceptional, reliable experience for users worldwide.",
        img: "/Kayna Slide 20.png",
      },

      fresult: {
        title: "Dashboard",
        text: "The dashboard offers a clean, intuitive interface where gym managers can effortlessly track daily classes, monitor sales, manage customer communications, and review customer satisfaction metrics. With a focus on simplicity and usability, it consolidates essential insights and tools into one central hub.",
        img: "/Kayna Slide 21.png",
        title2: "Other Pages",
        text2:
          "Beyond the dashboard, other pages like Select Data, Your Details, Your Insurance Policy, and Policy Information ensure a streamlined user journey. Each page is thoughtfully designed to simplify tasks, provide clear insights, and guide users through managing their insurance policies with ease and confidence.",
        img2: "/Kayna Slide 10.png",
      },
      fDeliverable: {
        title: "What Our Client Get",
        text: "After countless late nights, brainstorming sessions, and a ton of teamwork, we delivered Kayna—a platform that’s set to change the game for embedded insurance. From its user-friendly dashboard to powerful data integration tools, every element was built with precision and purpose. Along with the platform, we provided detailed documentation, all the necessary files, and hands-on guidance to make sure the Kayna team hit the ground running.  This wasn’t just another project—it was a shared mission. Kayna is now ready to connect SaaS platforms, brokers, and carriers, giving businesses a smarter way to offer tailored insurance while opening up brand-new revenue opportunities. It’s not just tech—it’s a step into the future of insurance.",
        img: "/Kayna Thumbnail Final.png",
      },
      cTestimonial: {
        avatar: "/images/testimonials/peter.png",
        name: "Peter Bermingham",
        role: "CTO",
        company: "Kayna",
        imgContent: "/InvertedCommas.png",
        content:
          "“We partnered with Zenveus and they exceeded our expectations.Zenveus was quick to understand the problem and then to consider and propose solutions. Good knowledge of the technology required (serverless, REST, Node, React, DB etc). Great communication to let me know of progress, questions, issues etc”",
      },
    },
  },
  {
    id: "2",
    label: "Woodskine ",
    path: "case-studies/2",
    imgSrc: "/Woodskine Thumbnail Final.png",
    imgSrc2: "/Woodskine Slide 1.png",
    downloads: "1.5k+",
    desc: "Luxury meets style with Woodskine’s Swiss-made handbags, designed for women who want nothing less than the best. ",
    details: {
      projOverview: {
        text: "Woodskine needed a digital presence that matched the luxury of their Swiss-made handbags. They turned to us for a website that was as sleek and elegant as their products. We crafted a simple, clean, and easy-to-navigate platform that highlights their timeless collection while making the shopping experience feel as high-end as the bags themselves. The result? A site that looks as premium as the brand, making it easier for their customers to shop in style.",
        serviceWeProvide: ["UI/UX Design", "Web Development"],
      },
      bAnalysis: {
        title: "Problems Finding",
        text: "These findings help in understanding the gaps in the market & potential opportunities for improvement & innovation.",
        img: "/Woodskine Slide 2.png",
        title2: "Solution",
        text2:
          "These solutions aim to address the identified challenges & fill the gaps in the market. Through innovation & improvement ",
        img2: "/Woodskine Slide 3.png",
      },
      eMap: {
        text: "Visual tools used to understand the thoughts, feelings, needs and motivations of a target audience",
        img: "/Woodskine Slide 4.png",
      },
      bIdentitydSystem: {
        img: "/Woodskine Slide 5.png",
        title2: "Colors",
        text2:
          "Colors play a crucial role in setting the tone and mood of a website. They influence how users perceive the brand and interact with the interface. By choosing the right colors, we create a visually appealing and cohesive experience.",
        img2: "/Woodskine Slide 5.png",
        title3: "Typography",
        text3:
          "Typography is key to ensuring readability and establishing a strong visual hierarchy. The right fonts not only improve the user experience by making text clear and easy to read, but also reflect the brand’s personality.",
        img3: "/Woodskine Slide 7.png",
      },
      tandlaunch: {
        title:
          "Once the website was built  we fully tested it using multiple browsers, mobile devices, laptops, and desktops",
        text: "Once we were sure the site was bug-free, we walked Woodskine through the CMS and gave them the chance to test everything and finalize the content. With that done, we were all set to launch. For the launch, we usually look at the old site’s analytics to pick the best time when traffic is lowest. But since Woodskine was starting fresh with a brand-new site, there were no visitors to worry about. So, we went ahead and launched at a time that worked best for the client.",
        img: "/Woodskine Slide 8.png",
      },

      fresult: {
        title: "Homepage",
        text: "The Woodskine website was designed to reflect the luxury and craftsmanship of the brand, creating an immersive and engaging experience. The clean, elegant UI ensures customers can easily explore and purchase the perfect handbag, all while feeling the essence of Swiss luxury.",
        img: "/Woodskine Slide 9.png",
        title2: "Other Pages",
        img2: "/Woodskine Slide 10.png",
      },
      fDeliverable: {
        title: "What Our Client Get",
        text: "Look, this is the closest you’ll get to a website that actually works for you. Here’s what it means: if we hadn’t delivered a platform that perfectly captures Woodskine’s luxury vibe while making it effortlessly user-friendly, we’d owe them more than just an apology. But we did. And not just that—we smashed it. We crafted a site that doesn’t just look gorgeous (it does) but makes browsing, exploring, and buying feel like an extension of Woodskine’s world-class experience. Because let’s face it, a luxury brand deserves a luxury website. Now, you’re still reading this, right? So, what’s stopping you from partnering with us for your next big project? Go ahead, book a call, and let’s build something incredible together.",
        img: "/Woodskine Slide 11.png",
      },
      cTestimonial: {
        avatar: "/Rectangle 40303.png",
        name: "Laurent Ayer -",
        role: "Founder",
        company: " Woodskine",
        imgContent: "/InvertedCommas.png",
        content:
          "““Zenveus is very professional and it has been a pleasure to work with them on this project. I strongly recommend their services if you need serious and reliable senior developers.””",
      },
    },
  },
];

export type KEYS = {
  projOverview: string;
  keyFeatures: string;
  projKeyComp: string;
  bAnalysis: string;
  cAnalysis: string;
  tandlaunch: string;
  fresult: string;
  eMap: string;
  userPersona: string;
  bIdentitydSystem: string;
  pPoints: string;
  cLessons: string;
  uiDesign: string;
  fDeliverable: string;
  cTestimonial: string;
};

export const keys: KEYS = {
  projOverview: "Project Overview",
  keyFeatures: "Key Features",
  projKeyComp: "Project Key Component",
  bAnalysis: "Business Analysis",
  cAnalysis: "Competitor Analysis",
  tandlaunch: "Test & Launch",
  fresult: "Final Result",
  eMap: "Empathy Map",
  userPersona: "User Personas",
  bIdentitydSystem: "Brand Identity & Design System",
  pPoints: "Paint Points",
  cLessons: "Crucial Lessons",
  uiDesign: "UI Design",
  fDeliverable: "Final Deliverable",
  cTestimonial: "Client Testimonial On This Project",
};
