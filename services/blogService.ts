import { Blog, CreateBlog } from "@/types/blog";
  //const API_URL = "http://localhost:5000/api/Blog";
//const API_URL = "https://localhost:5001/api/Blog";
// const API_URL =  "https://localhost:7026//api/Blog";
//const API_URL = "http://localhost:5176/api/Blog";

export const API_URL = "http://localhost:5205/api/Blog";


   
/**
 * Get all blogs
 */
export async function getBlogs(): Promise<Blog[]> {
  const res = await fetch(API_URL, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return res.json();
}


/**
 * Get blog by id
 */
export async function getBlogById(id: number): Promise<Blog> {
  const res = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }

  return res.json();
}

/**
 * Create blog
 */
export async function createBlog(blog: CreateBlog): Promise<void> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blog),
  });

  if (!res.ok) {
    throw new Error("Failed to create blog");
  }
}

/**
 * Update blog
 */
export async function updateBlog(
  id: number,
  blog: Blog
): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blog),
  });

  if (!res.ok) {
    throw new Error("Failed to update blog");
  }
}

/**
 * Delete blog
 */
export async function deleteBlog(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete blog");
  }
}
