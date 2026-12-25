"use client";

import { useState } from "react";
import { Blog, CreateBlog } from "@/types/blog";
import Link from "next/link";

type BlogFormProps<T extends Blog | CreateBlog> = {
  initialData: T;
  onSubmit: (data: T) => Promise<void>;
};

export default function BlogForm<T extends Blog | CreateBlog>({
  initialData,
  onSubmit,
}: BlogFormProps<T>) {
  const [form, setForm] = useState<T>(initialData);
  const [loading, setLoading] = useState(false);
  
// type Props = {
//   initialData: Blog | CreateBlog;
//   onSubmit: (blog: Blog | CreateBlog) => Promise<void>;
// };

// export default function BlogForm({ initialData, onSubmit }: Props) {
//   const [form, setForm] = useState<Blog | CreateBlog>(initialData);
//   const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) =>  {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(form);
    setLoading(false);
  };

  return ( 

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4
      bg-gradient-to-br from-green-500 via-indigo-700 to-green-400">
\
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-8 
      bg-gradient-to-br from-gray-300 to-white ">

        {/* Back Button */}
        <div className="mb-4">
          <Link
            href="/blogs"
            className="inline-block px-4 py-2 border border-black bg-blue-800 hover:bg-fuchsia-950 text-white rounded-lg font-medium transition"
          >
            Back
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {"id" in form ? "Edit Blog" : "Create Blog"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/*  Blog Name */}
          <div >
            <label className="block text-lg font-medium text-black mb-1 font-semibold font-sans">
              Blog Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
              className="w-full px-4 py-2 border rounded-lg text-black placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-lg font-medium text-black mb-1 font-semibold font-sans">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write blog description"
              rows={4}
              required
              className="w-full px-4 py-2 border rounded-lg text-black placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-lg font-medium text-black mb-1 font-semibold font-sans">
              Author
            </label>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Author name"
              required
              className="w-full px-4 py-2 border rounded-lg text-black placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-lg font-medium text-black mb-1 font-semibold font-sans">
              Image URL
            </label>
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border rounded-lg text-black placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* Image Preview */}
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="Preview "
              className="w-full h-40 object-cover text-black rounded-lg border placeholder-gray-900"
            />
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-fuchsia-950 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}
