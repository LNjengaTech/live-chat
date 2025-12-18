// const Sidebar = () => {
//   return (
//     <div className="flex flex-col w-full md:w-[400px] border-r border-gray-300 dark:border-gray-700 h-full">
//       {/* Header & Toggle */}
//       <div className="p-4 space-y-4">
//         <h2 className="text-2xl font-bold px-2">Chatx</h2>
        
//         <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-full">
//           <button className="flex-1 py-2 px-4 rounded-full bg-slate-700 text-white text-sm font-medium shadow-sm">
//             Messages
//           </button>
//           <button className="flex-1 py-2 px-4 rounded-full text-gray-500 text-sm font-medium">
//             Groups
//           </button>
//         </div>

//         {/* Search Bar - This handles your "Unique Username" search */}
//         <input 
//           type="text" 
//           placeholder="Search by username..."
//           className="w-full py-3 px-5 rounded-3xl bg-white dark:bg-gray-800 outline-none border-none shadow-sm text-sm"
//         />
//       </div>

//       {/* Chat List */}
//       <div className="flex-1 overflow-y-auto px-2">
//         {/* Example Item */}
//         <div className="flex items-center gap-3 p-3 hover:bg-white/50 dark:hover:bg-gray-800 rounded-2xl cursor-pointer transition-all">
//           <div className="relative">
//              <img src="https://avatar.iran.liara.run/public/boy" className="w-12 h-12 rounded-full border-2 border-white" alt="avatar" />
//              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
//           </div>
//           <div className="flex-1 min-w-0">
//             <div className="flex justify-between items-baseline">
//               <h3 className="font-bold text-sm truncate">kevin.eth</h3>
//               <span className="text-[10px] opacity-50">14:28</span>
//             </div>
//             <p className="text-xs opacity-60 truncate">kevin.eth is typing...</p>
//           </div>
//           <div className="bg-primary-blue text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">1</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;