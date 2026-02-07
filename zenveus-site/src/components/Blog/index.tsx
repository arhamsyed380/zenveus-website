import { ourBlog } from "@/data/blog";
import Section from "../Section";
import BlogList from "@/components/Blog/BlogList";

const BlogSection = () => {
  return (
    <Section title="Our Latest Blog" heading="Things to chew on">
      <p className='text-center mt-8 text-base text-gray'>
      We believe we walk the walk. But we also talk the talk. Make yourself comfy and read about whatever is dear to us.
        </p>
      <BlogList blogData={ourBlog} />
    </Section>
  );
};

export default BlogSection;
