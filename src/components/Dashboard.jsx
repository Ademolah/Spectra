// import React, { useEffect, useState } from "react";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("spectra_token");
//     const name = localStorage.getItem("spectra_name")

//     if (name){
//         setUser({name})
//     }

//     const fetchUser = async () => {
//       try {
//         const res = await fetch(`http://localhost:4000/api/users/profile`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await res.json();
//         if (res.ok) {
//           setUser(data);
//         } else {
//           console.error("Failed to fetch user profile");
//         }
//       } catch (err) {
//         console.error("Error:", err);
//       }
//     };

//     if (token) fetchUser();
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#f4f9fd] px-6 py-8">
//       <div className="max-w-6xl mx-auto">
//         {/* Welcome Section */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-[#00477B]">
//             {user ? `Welcome back, ${user.name.split(" ")[0]} 👋` : "Loading..."}
            
//           </h1>
//           <p className="text-gray-600 mt-1">Your Spectra cloud dashboard</p>
//         </div>

//         {/* Dashboard Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* Card 1: Active Deployments */}
//           <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
//             <h2 className="text-[#00477B] text-lg font-semibold">Deployments</h2>
//             <p className="text-gray-500 mt-2">2 active deployments</p>
//             <button className="mt-4 px-4 py-2 rounded-lg bg-[#00477B] text-white hover:bg-[#00345a] text-sm">
//               View All
//             </button>
//           </div>

//           {/* Card 2: Usage */}
//           <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
//             <h2 className="text-[#00477B] text-lg font-semibold">Usage</h2>
//             <p className="text-gray-500 mt-2">125 compute hours used</p>
//             <button className="mt-4 px-4 py-2 rounded-lg bg-[#00477B] text-white hover:bg-[#00345a] text-sm">
//               See Details
//             </button>
//           </div>

//           {/* Card 3: Quick Action */}
//           <div className="bg-[#00477B] p-6 rounded-2xl shadow-md text-white flex flex-col justify-between">
//             <div>
//               <h2 className="text-lg font-semibold">Quick Action</h2>
//               <p className="mt-2 text-[#CFEFFF]">Ready to deploy something new?</p>
//             </div>
//             <button className="mt-6 px-4 py-2 rounded-lg bg-[#50D6FE] text-[#00477B] hover:bg-[#3ecdfb] text-sm font-semibold">
//               + New Deployment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import DashboardLayout from "./DashLayout";

export default function Dashboard() {
  const [user, setUser] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("spectra_token");
//     const name = localStorage.getItem("spectra_name");

//     // ✅ Use name from GitHub redirect first
//     if (name) {
//       setUser({ name });
//     }

//     console.log('name ',name)

//     // 🔒 Optional: Try fetching user profile if we eventually build this endpoint
//     const fetchUser = async () => {
//       try {
//         const res = await fetch(`http://localhost:4000/api/auth/github/`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//           credentials: "include"
//         });

//         if (!res.ok) return;

//         const data = await res.json();
//         if (data.name) setUser(data);
//       } catch (err) {
//         console.error("Error fetching profile:", err);
//       }
//     };

//     if (token) fetchUser();
//   }, []);
    useEffect(() => {
  const token = localStorage.getItem("spectra_token");

  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/auth/github/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        console.warn("User not authenticated");
        return;
      }

      const data = await res.json();
      console.log("Fetched user:", data);
      if (data.name) setUser(data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  if (token) fetchUser();
}, []);




  const firstName = user?.name?.split(" ")[0];

  return (
    // <div className="min-h-screen bg-[#f4f9fd] px-6 py-8">
    //   <div className="max-w-6xl mx-auto">
    //     {/* Welcome Section */}
    //     <div className="mb-8">
    //       <h1 className="text-3xl font-bold text-[#00477B]">
    //         {firstName ? `Welcome back, ${firstName} 👋` : "Loading..."}
    //       </h1>
    //       <p className="text-gray-600 mt-1">Your Spectra cloud dashboard</p>
    //     </div>

    //     {/* Dashboard Grid */}
    //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    //       {/* Card 1: Active Deployments */}
    //       <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
    //         <h2 className="text-[#00477B] text-lg font-semibold">Deployments</h2>
    //         <p className="text-gray-500 mt-2">2 active deployments</p>
    //         <button className="mt-4 px-4 py-2 rounded-lg bg-[#00477B] text-white hover:bg-[#00345a] text-sm">
    //           View All
    //         </button>
    //       </div>

    //       {/* Card 2: Usage */}
    //       <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
    //         <h2 className="text-[#00477B] text-lg font-semibold">Usage</h2>
    //         <p className="text-gray-500 mt-2">125 compute hours used</p>
    //         <button className="mt-4 px-4 py-2 rounded-lg bg-[#00477B] text-white hover:bg-[#00345a] text-sm">
    //           See Details
    //         </button>
    //       </div>

    //       {/* Card 3: Quick Action */}
    //       <div className="bg-[#00477B] p-6 rounded-2xl shadow-md text-white flex flex-col justify-between">
    //         <div>
    //           <h2 className="text-lg font-semibold">Quick Action</h2>
    //           <p className="mt-2 text-[#CFEFFF]">Ready to deploy something new?</p>
    //         </div>
    //         <button className="mt-6 px-4 py-2 rounded-lg bg-[#50D6FE] text-[#00477B] hover:bg-[#3ecdfb] text-sm font-semibold">
    //           + New Deployment
    //         </button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <DashboardLayout>
      <h1 className="text-2xl font-semibold text-[#00477B] mb-2">
        Welcome back{firstName ? `, ${firstName}` : ""} 👋
      </h1>
      <p className="text-gray-600">Your cloud platform is ready to deploy.</p>
    </DashboardLayout>
  );
}

