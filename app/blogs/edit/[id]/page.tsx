"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import BlogForm from "@/components/BlogForm";
import { getBlogById, updateBlog } from "@/services/blogService";
import { Blog } from "@/types/blog";

export default function EditBlogPage() {
  const { id } = useParams();
  const router = useRouter();

  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    if (id) {
      loadBlog();
    }
  }, [id]);

  const loadBlog = async () => {
    const data = await getBlogById(Number(id));
    setBlog(data);
  };

  if (!blog) {
    return <p className="p-5">Loading...</p>;
  }

  return (
    <BlogForm
      initialData={blog}
      onSubmit={async (updatedBlog: Blog) => {
        await updateBlog(updatedBlog.id, updatedBlog);
        router.push("/blogs");
      }}
    />
  );
}
