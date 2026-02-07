import React from "react";
import Image from "next/image";
import Link from "next/link";
import { senFont, urbanist } from "@/app/fonts";
import Section from "../Section";

const BlogList = ({ blogData }: { blogData: any }) => {
  return (
    <Section title="Our Blogs" heading="">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-[30px] lg:mt-[55px]">
      {blogData.map((blog: any, index: number) => (
        <div key={index}>
          <Link href={blog.path}>
            <Image
              src={blog.imgSrc}
              alt={blog.label}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "100%", height: "auto" }}
            />
          </Link>
          <div className="my-6">
            <span className="w-full text-sm lg:text-base flex items-center mb-4 font-bold text-[#C1C1C5]">
              {blog.date}
              {" • "}
              {blog.readingTime}
              {" read"}
            </span>
            <span
              className={`${senFont.className} mx-auto text-xl lg:text-2xl font-bold text-[#FFFFFF]`}
            >
              {blog.label}
            </span>
            <p
              className={`${urbanist.className} text-[#C1C1C5] text-sm my-2 lg:text-lg font-normal`}
            >
              {blog.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
    </Section>
  );
};

export default BlogList;
