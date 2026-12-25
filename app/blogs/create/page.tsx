"use client";

import { useState } from "react";
import { Blog } from "@/types/blog";
import { createBlog } from "@/services/blogService";
import BlogForm from "@/components/BlogForm";
import { CreateBlog } from "@/types/blog";
import { useRouter } from "next/navigation";

export default function CreateBlogPage() {
  const router = useRouter();

  const initialData: CreateBlog = {
    name: "",
    description: "",
    author: "",
    imageUrl: "",
  };

    // Explicitly type T as CreateBlog
  const handleSubmit = async (newBlog: CreateBlog) => {
    await createBlog(newBlog); // ✅ matches type
    router.push("/blogs");
  };

  return (
     <BlogForm<CreateBlog>
      initialData={initialData} // ✅ CreateBlog
      onSubmit={handleSubmit}
    />
  );
}
// export default function CreateBlogPage() {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [author, setAuthor] = useState("");
//   const [imageUrl, setImageUrl] = useState("");

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();

//     const blog: Blog = {
      
//       name,
//       description,
//       author,
//       imageUrl,
//     };

//     try {
//       await createBlog(blog);
//       alert("Blog created successfully!");

//       // reset form
//       setName("");
//       setDescription("");
//       setAuthor("");
//       setImageUrl("");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to create blog");
//     }
//   }

//   return (
//     <div className="max-w-xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Create Blog</h1>

//       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//         <input
//           type="text"
//           placeholder="Blog Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border p-2 rounded"
//           required
//         />

//         <input
//           type="text"
//           placeholder="Author"
//           value={author}
//           onChange={(e) => setAuthor(e.target.value)}
//           className="border p-2 rounded"
//           required
//         />

//         <input
//           type="text"
//           placeholder="Image URL"
//           value={imageUrl}
//           onChange={(e) => setImageUrl(e.target.value)}
//           className="border p-2 rounded"
//         />

//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="border p-2 rounded h-40"
//           required
//         />

//         <button
//           type="submit"
//           className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
//         >
//           Create Blog
//         </button>
//       </form>
//     </div>
//   );
// }
