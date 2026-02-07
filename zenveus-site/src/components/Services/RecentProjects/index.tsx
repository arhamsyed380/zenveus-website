import React from "react";
import Image from "next/image";
import { recentProjects } from "@/data/recent-projects";
import Link from "next/link";
import Section from "../../Section";
import { senFont, urbanist } from "@/app/fonts";
import Button from "@/components/Button";
import Arrow from "../../icons/Arrow";

const RecentProjects = () => {
  return (
    <Section
      title="Our Portfolio"
      heading="Recent projects that our team loved working on"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-[30px] lg:mt-[55px]">
        {recentProjects.map((project, index) => (
          <React.Fragment key={index}>
            <div>
              <Link href={project.path}>
                <Image
                  src={project.imgSrc}
                  width={791}
                  height={411}
                  alt={project.label}

                />
              </Link>
              <div className="my-6">
                <span
                  className={`${senFont.className} mx-auto text-xl lg:text-2xl font-bold text-[#FFFFFF]`}
                >
                  {project.label}
                </span>
                <p
                  className={`${urbanist.className} text-[#C1C1C5] text-sm my-2 lg:text-lg font-normal`}
                >
                  {project.desc}
                </p>
                
              </div>
              <Link href={`/case-studies/${project.id}`}>
                <Button
                  className="text-sm gap-x-4 lg:gap-x-5"
                  icon={Arrow}
                  rotateOnHover
                >
                  View Complete Case Study
                </Button>
              </Link>
            </div>
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
};

export default RecentProjects;
