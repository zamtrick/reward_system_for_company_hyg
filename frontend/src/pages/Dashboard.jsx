// import Sidebar from "../components/Sidebar";
// // import Navbar from "../components/Navbar";
// import { Outlet } from "react-router-dom";

// const Dashboard = () => {
//   return (
//     <div className="min-h-screen flex bg-gray-50">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main content area */}
//       <div className="flex-1 flex flex-col">
//         {/* Navbar */}
//         {/* <Navbar /> */}

//         {/* Page content */}
//         <main className="flex-1 overflow-y-auto">
//           {/* Wrap content in a card-like container */}
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar (left on desktop, bottom on mobile) */}
      <Sidebar />
      <Header />


      {/* Main content */}
      <div className="md:ml-64 flex flex-col">
        <main className="flex-1 overflow-y-auto p-4 pb-20 md:pb-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

