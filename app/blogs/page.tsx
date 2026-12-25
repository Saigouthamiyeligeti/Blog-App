"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Blog } from "@/types/blog";
import { getBlogs, deleteBlog } from "@/services/blogService";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    const data = await getBlogs();
    setBlogs(data);
  };

  const handleDelete = async (id: number) => {
    await deleteBlog(id);
    loadBlogs();
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-500 via-indigo-700 to-green-400 py-12">
      {/* Centered Container */}
      <div className="max-w-7xl mx-auto px-4">

        {/* 🔹 Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h1 className="md:text-7xl font-extrabold text-white mb-4 md:mb-0 animate-slide-in-left ">
            Blogs
          </h1>

          <Link
            href="/blogs/create"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold 
            border-2 border-white rounded-lg transform hover:scale-105 transition-transform duration-300"
          >
            + Create Blog
          </Link>
        </div>

        {/* 🔹 Blog Cards Grid */}
        {blogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-gradient-to-br from-gray-300 to-white rounded-2xl shadow-md p-5 border-3 border-green-600 
                hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
                
                {/* ID */}
                <h3 className="text-lg text-black mb-2"><span className="font-semibold">ID : </span>{blog.id}</h3>
                
                {/* Blog Name */}
                <h3 className="text-xl md:text-2xl font-semibold text-black mb-2">Blog Name : {blog.name}</h3>

                {/* Description */}
                <p className="text-lg text-black mb-2"><span className="font-semibold">Description : </span>{blog.description}</p>

                {/* Author */}
                <p className="text-black mb-4"><span className="font-semibold">Author : </span> {blog.author}</p>

                {/* Image */}
                {blog.imageUrl?.trim() && (
                  <img
                    src={blog.imageUrl}
                    alt={blog.name}
                    className="w-full h-48 object-cover rounded-lg mb-4 border border-green-500"
                  />
                )}

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <Link
                    href={`/blogs/edit/${blog.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1 rounded-lg transition-colors duration-300"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1 rounded-lg transition-colors duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white text-center text-xl mt-10">
            No blogs found. Create your first blog!
          </p>
        )}
      </div>
    </div>
  );
}











// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { Blog } from "@/types/blog";
// import { getBlogs, deleteBlog } from "@/services/blogService";

// export default function BlogsPage() {
//   const [blogs, setBlogs] = useState<Blog[]>([]);

//   useEffect(() => {
//     loadBlogs();
//   }, []);

//   const loadBlogs = async () => {
//     const data = await getBlogs();
//     setBlogs(data);
//   };

//   const handleDelete = async (id: number) => {
//     await deleteBlog(id);
//     loadBlogs();
//   };

//   return (
//     <div className="min-h-screen w-full bg-gradient-to-br from-green-500 via-indigo-700 to-green-400 py-12">
//       {/* Centered Container */}
//       <div className="max-w-3xl mx-auto px-4">

//         {/* 🔹 Header Section */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-12">
//           <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 md:mb-0 animate-slide-in-left">
//             Blogs
//           </h1>

//           <Link
//             href="/blogs/create"
//             className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transform hover:scale-105 transition-transform duration-300"
//           >
//             + Create Blog
//           </Link>
//         </div>

//         {/* 🔹 Blog Cards */}
//         <div className="space-y-6">
//           {blogs.length > 0 ? (
//             blogs.map((blog) => (
//               <div
//                 key={blog.id}
//                 className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1 max-w-xl mx-auto"
//               >
//                 {/* Blog Name */}
//                 <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
//                   {blog.name}
//                 </h3>

//                 {/* Description */}
//                 <p className="text-gray-600 mb-2">{blog.description}</p>

//                 {/* Author */}
//                 <p className="text-gray-700 mb-4">
//                   <span className="font-semibold">Author:</span> {blog.author}
//                 </p>

//                 {/* Image */}
//                 {blog.imageUrl?.trim() && (
//                   <img
//                     src={blog.imageUrl}
//                     alt={blog.name}
//                     className="w-full h-48 object-cover rounded-lg mb-4 border border-gray-200"
//                   />
//                 )}

//                 {/* Action Buttons */}
//                 <div className="flex space-x-4">
//                   <Link
//                     href={`/blogs/edit/${blog.id}`}
//                     className="text-blue-600 hover:underline font-medium"
//                   >
//                     Edit
//                   </Link>
//                   <button
//                     onClick={() => handleDelete(blog.id)}
//                     className="text-red-600 hover:underline font-medium"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-white text-center text-xl mt-10">
//               No blogs found. Create your first blog!
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }













// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { Blog } from "@/types/blog";
// import { getBlogs, deleteBlog } from "@/services/blogService";

// export default function BlogsPage() {
//   const [blogs, setBlogs] = useState<Blog[]>([]);

//   useEffect(() => {
//     loadBlogs();
//   }, []);

//   const loadBlogs = async () => {
//     const data = await getBlogs();
//     setBlogs(data);
//   };

//   const handleDelete = async (id: number) => {
//     await deleteBlog(id);
//     loadBlogs();
//   };

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-8">
//       {/* 🔹 Header + Create Button */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-9xl font-bold text-gray-800">Blogs</h2>

//         {/* ✅ CREATE BLOG REDIRECT LINK */}
//         <Link
//           href="/blogs/create"
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
//         >
//           + Create Blog
//         </Link>
//       </div>

//       {/* 🔹 Blog Cards */}
//       <div className="space-y-4">
//         {blogs.map((blog) => (
//           <div
//             key={blog.id}
//             className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition"
//           >
//             <h3 className="text-xl font-semibold text-gray-800 mb-2">{blog.name}</h3>
//             <p className="text-gray-600 mb-2">{blog.description}</p>
//             <p className="text-gray-700 mb-2">
//               <span className="font-semibold">Author:</span> {blog.author}
//             </p>

//             {blog.imageUrl?.trim() && (
//               <img
//                 src={blog.imageUrl}
//                 alt={blog.name}
//                 className="w-full h-48 object-cover rounded-lg mb-4"
//               />
//             )}

//             <div className="flex space-x-4">
//               <Link
//                 href={`/blogs/edit/${blog.id}`}
//                 className="text-blue-600 hover:underline font-medium"
//               >
//                 Edit
//               </Link>
//               <button
//                 onClick={() => handleDelete(blog.id)}
//                 className="text-red-600 hover:underline font-medium"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}

//         {blogs.length === 0 && (
//           <p className="text-gray-500 text-center mt-10">No blogs found. Create your first blog!</p>
//         )}
//       </div>
//     </div>
//   );
// }















// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { Blog } from "@/types/blog";
// import { getBlogs, deleteBlog } from "@/services/blogService";

// export default function BlogsPage() {
//   const [blogs, setBlogs] = useState<Blog[]>([]);

//   useEffect(() => {
//     loadBlogs();
//   }, []);

//   const loadBlogs = async () => {
//     const data = await getBlogs();
//     setBlogs(data);
//   };

//   const handleDelete = async (id: number) => {
//     await deleteBlog(id);
//     loadBlogs();
//   };

//   return (
//     <div
//       style={{
//         maxWidth: 800,
//         margin: "0 auto",
//         padding: 20,
//       }}
//     >
//       {/* 🔹 Header + Create Button */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: 20,
//         }}
//       >
//         <h2 className="text-2xl">Blogs</h2>

//         {/* ✅ CREATE BLOG REDIRECT LINK */}
//         <Link
//           href="/blogs/create"
//           style={{
//             padding: "8px 14px",
//             backgroundColor: "#2563eb",
//             color: "#fff",
//             borderRadius: 6,
//             textDecoration: "none",
//             fontWeight: 500,
//           }}
//         >
//           + Create Blog
//         </Link>
//       </div>

//       {/* 🔹 Blog Cards */}
//       {blogs.map((blog) => (
//         <div
//           key={blog.id}
//           style={{
//             background: "#fff",
//             borderRadius: 10,
//             padding: 16,
//             marginBottom: 16,
//             boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
//           }}
//         >
//           <h3>{blog.name}</h3>
//           <p>{blog.description}</p>
//           <p>
//             <strong>Author:</strong> {blog.author}
//           </p>

//           {blog.imgUrl?.trim() && (
//             <img src={blog.imgUrl} width={120} alt={blog.name} />
//           )}

//           <div style={{ marginTop: 10 }}>
//             <Link href={`/blogs/edit/${blog.id}`}>Edit</Link>{" "}
//             <button onClick={() => handleDelete(blog.id)}>Delete</button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
