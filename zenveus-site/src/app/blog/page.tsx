import React from "react";
import BlogHeroSection from "@/components/Blog/BlogHeroSection";
import BookaCall from "@/components/BookaCall";
import BlogList from "@/components/Blog/BlogList";
import { blogList, ourBlog } from "@/data/blog";

const Blog = () => {
  return (
    <div className="py-10">
      <BlogHeroSection heroBlog={ourBlog} />
      <BlogList blogData={blogList} />
      <BookaCall />
    </div>
  );
};

export default Blog;
