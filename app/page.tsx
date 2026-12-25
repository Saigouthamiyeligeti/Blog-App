import Link from "next/link";

export default function Home() {
  return (
    // <div
    //   style={{
    //     minHeight: "100vh",
    //     display: "flex",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     background: "linear-gradient(135deg, #8cd418, #172ba0, #8cd418)",
    //   }}
    // >
    // <div className="min-h-screen flex justify-center items-center bg-[linear-gradient(135deg, #d48218, #172ba0, #8cd418)]">

    <div className="min-h-screen flex justify-center items-center 
                bg-gradient-to-br from-green-500 via-indigo-700 to-green-400">
      {/* Your content here */}

      <div className="mx-auto text-center w-[420px] p-6">
        <h1 className="text-[#03cff3] text-4xl font-bold mb-5 ">
          Blog Application
        </h1>
        
        <p className="text-[#23c4e0] mb-5 text-2xl transform hover:scale-100 transition-transform duration-500">
          Create, edit and manage blogs easily
        </p>
        
        <Link
        href="/blogs"
        className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transform hover:scale-110 transition-transform duration-500"
        >
          Go to Blogs →
          </Link>
      </div>

      {/* <div className="card" style={{ textAlign: "center", width: 420 }}>
        <h1 className="title" style={{ color: "#03cff3", marginBottom: 20,  fontSize: "40px", fontWeight: "bold" } }>Blog Application</h1>
        <p style={{ color: "#23c4e0", marginBottom: 20 }}>
          Create, edit and manage blogs easily
        </p>

        <Link href="/blogs" className="btn btn-primary">
          Go to Blogs →
        </Link>
      </div> */}
    </div>
  );
}



// import Link from "next/link";

// export default function Home() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-600 to-purple-700">
//       <div className="bg-white p-10 rounded-xl shadow-xl text-center max-w-md">
//         <h1 className="text-3xl font-bold text-gray-800 mb-4">
//           Blog Application
//         </h1>

//         <p className="text-gray-600 mb-6">
//           Create, edit and manage blogs 
//         </p>

//         <Link
//           href="/blogs"
//           className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
//         >
//           Go to Blogs →
//         </Link>
//       </div>
//     </div>
//   );
// }




// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
