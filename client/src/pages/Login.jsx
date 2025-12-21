import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, Loader2 } from "lucide-react";
import useLogin from "../hooks/useLogin";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(username, password);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center flex-1 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h1>
            <p className="text-sm opacity-60">Login to continue chatting</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primary-blue outline-none transition-all"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primary-blue outline-none transition-all"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary-blue text-white rounded-xl font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  Login
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm opacity-60">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-primary-blue font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


// import { useState } from "react";
// import { Link } from "react-router-dom";
// import useLogin from "../hooks/useLogin";

// const Login = () => {
// 	const [username, setUsername] = useState("");
// 	const [password, setPassword] = useState("");
// 	const { loading, login } = useLogin();

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();
// 		await login(username, password);
// 	};

// 	return (
// 		<div className='flex flex-col items-center justify-center min-w-96 mx-auto p-6'>
// 			<div className='w-full p-8 rounded-3xl shadow-xl bg-white dark:bg-gray-800'>
// 				<div className='flex justify-center mb-6'>
// 					<div className='w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold'>
// 						FastChat
// 					</div>
// 				</div>
// 				<h1 className='text-2xl font-bold text-center mb-8'>Welcome Back!</h1>

// 				<form onSubmit={handleSubmit} className='space-y-4'>
// 					<input
// 						type='text'
// 						placeholder='Username'
// 						className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
// 						value={username}
// 						onChange={(e) => setUsername(e.target.value)}
// 					/>
// 					<input
// 						type='password'
// 						placeholder='Password'
// 						className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
// 						value={password}
// 						onChange={(e) => setPassword(e.target.value)}
// 					/>

// 					<button className='w-full bg-primary-blue text-white h-14 rounded-2xl font-bold text-lg mt-4'>
// 						{loading ? "Logging in..." : "Login"}
// 					</button>

// 					<p className='text-center text-sm text-gray-500 mt-4'>
// 						Don't have an account? <Link to='/signup' className='text-primary-blue'>Sign Up</Link>
// 					</p>
// 				</form>
// 			</div>
// 		</div>
// 	);
// };
// export default Login;