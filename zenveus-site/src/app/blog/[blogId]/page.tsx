import BookACall from "@/components/BookaCall";
import BlogPageHeroSection from "@/components/Blog/BlogPageHeroSection";
import { allBlog } from "@/data/blog";
import Section from "@/components/Section";

export async function generateStaticParams() {
  return allBlog.map((blog) => ({
    blogId: blog.id,
  }));
}

const BlogPage = async ({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) => {
  const { blogId } = await params;
  const blog = allBlog.find((blog) => blog.id === blogId);

  if (!blog) {
    return <h1>Blog not found</h1>;
  }

  return (
    <Section title="" heading="">
      <BlogPageHeroSection blog={blog} />
      <BookACall />
    </Section>
  );
};

export default BlogPage;
