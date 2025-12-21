import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Loader2 } from "lucide-react";
import useSignup from "../hooks/useSignup";

const SignUp = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const { signup, loading } = useSignup();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(formData);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex items-center justify-center flex-1 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-2">
              Create Account
            </h1>
            <p className="text-sm opacity-60">Sign up to start chatting</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input
                type="text"
                name="username"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primary-blue outline-none transition-all"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primary-blue outline-none transition-all"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primary-blue outline-none transition-all"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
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
                  Creating account...
                </>
              ) : (
                <>
                  <UserPlus size={20} />
                  Sign Up
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm opacity-60">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary-blue font-medium hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;



// import { useState } from "react";
// import { Link } from "react-router-dom";
// import useSignup from "../hooks/useSignup";


// const SignUp = () => {
// 	const [inputs, setInputs] = useState({
// 		username: "",
// 		password: "",
// 		confirmPassword: "",
// 		gender: "male",
// 	});

// 	const { loading, signup } = useSignup();



// 	const handleSubmit = async (e) => {
// 		e.preventDefault();
// 		await signup(inputs);
// 	};

// 	return (
// 		<div className='flex flex-col items-center justify-center min-w-96 mx-auto p-6'>
// 			<div className='w-full p-8 rounded-3xl shadow-xl bg-white dark:bg-gray-800 transition-all'>
// 				<h1 className='text-3xl font-bold text-center text-gray-800 dark:text-white mb-2'>
// 					Start a Fun Communication
// 				</h1>
// 				<p className='text-center text-primary-blue font-semibold mb-8 text-lg'>with Anonymity</p>

// 				<form onSubmit={handleSubmit} className='space-y-4'>
// 					<div>
// 						<input
// 							type='text'
// 							placeholder='Unique Username'
// 							className='w-full input input-bordered h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
// 							value={inputs.username}
// 							onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
// 						/>
// 					</div>

// 					<div>
// 						<input
// 							type='password'
// 							placeholder='Password'
// 							className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
// 							value={inputs.password}
// 							onChange={(e) => setInputs({ ...inputs, password: e.target.value })}
// 						/>
// 					</div>

// 					<div>
// 						<input
// 							type='password'
// 							placeholder='Confirm Password'
// 							className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
// 							value={inputs.confirmPassword}
// 							onChange={(e) => setInputs({ ...inputs, confirmPassword: e.target.value })}
// 						/>
// 					</div>

// 					<button 
// 						disabled={loading}
// 						className='w-full bg-primary-blue text-white h-14 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity mt-4'
// 					>
// 						{loading ? "Creating Account..." : "Create an account"}
// 					</button>

// 					<div className='text-center mt-4'>
// 						<Link to='/login' className='text-sm text-gray-500 hover:text-primary-blue transition-colors'>
// 							Already have an account? Login
// 						</Link>
// 					</div>
// 				</form>
// 			</div>
// 		</div>
// 	);
// };
// export default SignUp;