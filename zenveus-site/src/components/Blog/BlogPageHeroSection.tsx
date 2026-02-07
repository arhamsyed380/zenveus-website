import Image from "next/image";
import { senFont, urbanist } from "@/app/fonts";
import Container from "../Container";
import Heading from "../Heading";
import BlogList from "./BlogList";
import { allBlog } from "@/data/blog";
import Facebook from "../icons/social/Facebook";
import Instagram from "../icons/social/Instagram";
import X from "../icons/social/X";

const getLatestBlogs = () => {
  const sortedBlogs = allBlog
    .map((blog) => ({
      ...blog,
      dateObj: new Date(blog.date),
    }))
    .sort((a: any, b: any) => b.dateObj - a.dateObj);

  return sortedBlogs.slice(0, 2);
};

const BlogPageHeroSection = ({ blog }: { blog: any }) => {
  const recentBlog = getLatestBlogs();
  return (
    <Container className={"relative section py-12 gap-y-6"}>
      <div className="flex flex-col lg:flex-row gap-y-6">
        <div className={"flex flex-col lg:w-4/6 gap-y-6"}>
          <Heading
            className={"text-4xl lg:text-6xl text-start capitalize lg:mr-20"}
          >
            {blog.label}
          </Heading>
          <div className="flex items-center gap-x-3.5">
            <img
              className="w-[50px] h-[50px] lg:w-14 lg:h-14 object-cover rounded-full"
              src={blog.avatar}
              alt={blog.adminLbl}
            />
            <h2 className={`flex flex-col gap-0.5`}>
              <span
                className={`${senFont.className} text-white font-bold text-base lg:text-xl`}
              >
                {blog.adminLbl}
              </span>
              <span
                className={`${urbanist.className} text-[#C1C1C5] font-bold text-sm lg:text-base`}
              >
                {blog.date}
                {" • "}
                {blog.readingTime}
                {" read"}
              </span>
            </h2>
          </div>
        </div>
        <div className="flex flex-col lg:w-1/3 mb-6 lg:mb-0 justify-start lg:items-end items-start">
          <div className="bg-[#2F313D] flex flex-row lg:flex-col lg:space-y-6 lg:space-x-0 space-x-4 p-4 rounded-lg">
            <Image src={"/thumbs-up.png"} width={24} height={24} alt="" />
            <Facebook />
            <Instagram />
            <Image src={"/linkedin.png"} width={24} height={24} alt="" />
            <X />
            <Image src={"/link-2.png"} width={24} height={24} alt="" />
          </div>
        </div>
      </div>
      <div className={`flex flex-col lg:w-4/6 gap-y-6 relative z-10`}>
        <Image
          src={blog.imgSrc}
          alt={blog.label}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: "100%", height: "auto", objectFit: "cover" }}
        />
        {blog.sections.map((section: any, index: number) => (
          <div className="mt-6 space-y-4" key={index}>
            <h3
              className={`${senFont.className} text-xl lg:text-3xl font-bold text-white`}
            >
              {section.title}
            </h3>
            <p
              className={`${urbanist.className} text-sm lg:text-xl font-normal text-[#C1C1C5] whitespace-pre-line`}
            >
              {section.text}
            </p>
            {section.imgSrc && (
              <Image
                src={section.imgSrc}
                alt={section.title}
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "100%", height: "auto" }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="block w-full mt-[30px] lg:mt-[55px]">
        <div className="relative border-t-2 border-b-2 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image src={"/eye.png"} width={24} height={24} alt="" />
            <span className="text-base font-bold">{blog.views}</span>
            <Image src={"/thumbs-up.png"} width={24} height={24} alt="" />
            <span className="text-base font-bold">{blog.likes}</span>
          </div>

          <div className="flex items-center space-x-4">
            <Image src={"/link-2.png"} width={24} height={24} alt="" />
            <Image src={"/share.png"} width={24} height={24} alt="" />
          </div>
        </div>
        <h3
          className={`${senFont.className} text-2xl lg:text-4xl font-bold text-white mt-[30px] lg:mt-[55px]`}
        >
          {"Recent Blog"}
        </h3>
        <BlogList blogData={recentBlog} />
      </div>
    </Container>
  );
};

export default BlogPageHeroSection;
