import { Navigate, Route, Routes } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import { Sun, Moon } from "lucide-react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import useAuthStore from "./store/useAuthStore";

function App() {
  const { theme, toggleTheme } = useTheme();
  const { authUser } = useAuthStore();

  return (
    <div className="min-h-screen bg-linear-to-br from-light-bg via-blue-50 to-light-bg dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      
      {/* HEADER */}
      <header className="p-4 flex justify-between items-center border-b border-gray-300/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md">
        <h1 className="text-xl font-bold tracking-tight bg-linear-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          FastChat - <span className="text-sm font-medium dark:text-gray-200 text-gray-800">Quickest message delivery platform</span> 
        </h1>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform shadow-sm"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} className="text-yellow-400" />
          )}
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <Routes>
          <Route
            path="/"
            element={authUser ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/login"
            element={authUser ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/signup"
            element={authUser ? <Navigate to="/" /> : <SignUp />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;


// import { Navigate, Route, Routes } from "react-router-dom";
// import { useTheme } from "./hooks/useTheme";
// import { Sun, Moon } from "lucide-react";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import SignUp from "./pages/SignUp";
// import useAuthStore from "./store/useAuthStore";

// function App() {
//   const { theme, toggleTheme } = useTheme();
//   const { authUser } = useAuthStore(); // Check if user is logged in

//   return (
//     <div className="min-h-screen bg-light-bg dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      
//       {/* HEADER: This stays visible on all pages */}
//       <header className="p-4 flex justify-between items-center border-b border-gray-300 dark:border-gray-700">
//         <h1 className="text-xl font-bold tracking-tight">FastChat</h1>
//         <button 
//           onClick={toggleTheme} 
//           className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform"
//         >
//           {theme === "light" ? <Moon size={20} /> : <Sun size={20} className="text-yellow-400" />}
//         </button>
//       </header>

//       {/* DYNAMIC CONTENT AREA: This changes based on the URL */}
//       <main className="flex-1 flex flex-col overflow-hidden">
//         <Routes>
//           {/* If logged in, show Home. If not, send to Login */}
//           <Route path='/' element={authUser ? <Home /> : <Navigate to={"/login"} />} />
          
//           {/* If logged in, don't show Login/Signup (redirect to Home) */}
//           <Route path='/login' element={authUser ? <Navigate to='/' /> : <Login />} />
//           <Route path='/signup' element={authUser ? <Navigate to='/' /> : <SignUp />} />
//         </Routes>
//       </main>
      
//     </div>
//   );
// }

// export default App;