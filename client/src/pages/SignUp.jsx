import { useState } from "react";
import { Link } from "react-router-dom";
import useSignup from "../hooks/useSignup";


const SignUp = () => {
	const [inputs, setInputs] = useState({
		username: "",
		password: "",
		confirmPassword: "",
		gender: "male",
	});

	const { loading, signup } = useSignup();



	const handleSubmit = async (e) => {
		e.preventDefault();
		await signup(inputs);
	};

	return (
		<div className='flex flex-col items-center justify-center min-w-96 mx-auto p-6'>
			<div className='w-full p-8 rounded-3xl shadow-xl bg-white dark:bg-gray-800 transition-all'>
				<h1 className='text-3xl font-bold text-center text-gray-800 dark:text-white mb-2'>
					Start a Fun Communication
				</h1>
				<p className='text-center text-primary-blue font-semibold mb-8 text-lg'>with Anonymity</p>

				<form onSubmit={handleSubmit} className='space-y-4'>
					<div>
						<input
							type='text'
							placeholder='Unique Username'
							className='w-full input input-bordered h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
							value={inputs.username}
							onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
						/>
					</div>

					<div>
						<input
							type='password'
							placeholder='Password'
							className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
							value={inputs.password}
							onChange={(e) => setInputs({ ...inputs, password: e.target.value })}
						/>
					</div>

					<div>
						<input
							type='password'
							placeholder='Confirm Password'
							className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
							value={inputs.confirmPassword}
							onChange={(e) => setInputs({ ...inputs, confirmPassword: e.target.value })}
						/>
					</div>

					<button 
						disabled={loading}
						className='w-full bg-primary-blue text-white h-14 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity mt-4'
					>
						{loading ? "Creating Account..." : "Create an account"}
					</button>

					<div className='text-center mt-4'>
						<Link to='/login' className='text-sm text-gray-500 hover:text-primary-blue transition-colors'>
							Already have an account? Login
						</Link>
					</div>
				</form>
			</div>
		</div>
	);
};
export default SignUp;