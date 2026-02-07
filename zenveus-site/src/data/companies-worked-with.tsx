import { SliderArrow } from "@/components/CompanyWorkedWith/SliderArrow";

export const companiesWorkedWith = [
  {
    alt: "Decubate",
    src: "/images/companies-worked-with/decubate.png",
  },
  {
    alt: "BeepBeep",
    src: "/images/companies-worked-with/BeepBeep.png",
  },
  {
    alt: "Blackstage Class",
    src: "/images/companies-worked-with/blackstage-class.png",
  },
  {
    alt: "Essential",
    src: "/images/companies-worked-with/Essential.svg",
  },
  {
    alt: "Griso",
    src: "/images/companies-worked-with/griso.svg",
  },
  {
    alt: "Kayna",
    src: "/images/companies-worked-with/kayna.svg",
  },
  {
    alt: "Woodskine",
    src: "/images/companies-worked-with/woodskine.png",
  },
];
export const sliderSettings = {
  centerMode: true,
  className: "w-full h-full center slider",
  infinite: true,
  slidesToScroll: 1,
  slidesToShow: 6,
  speed: 1500,
  autoplay: true,
  dots: false,
  rows: 1,
  nextArrow: <SliderArrow direction="next" />,
  prevArrow: <SliderArrow direction="prev" />,
  autoplaySpeed: 1500,
  responsive: [
    {
      breakpoint: 1536,
      settings: {
        slidesToShow: 5,
        rows: 1,
      },
    },
    {
      breakpoint: 1366,
      settings: {
        slidesToShow: 4,
        rows: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2.5,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 450,
      settings: {
        slidesToShow: 1.7,
      },
    },
    {
      breakpoint: 400,
      settings: {
        slidesToShow: 1.3,
      },
    },
  ],
};
