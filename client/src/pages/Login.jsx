import { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../hooks/useLogin";

const Login = () => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const { loading, login } = useLogin();

	const handleSubmit = async (e) => {
		e.preventDefault();
		await login(username, password);
	};

	return (
		<div className='flex flex-col items-center justify-center min-w-96 mx-auto p-6'>
			<div className='w-full p-8 rounded-3xl shadow-xl bg-white dark:bg-gray-800'>
				<div className='flex justify-center mb-6'>
					<div className='w-16 h-16 bg-primary-blue rounded-full flex items-center justify-center text-white text-2xl font-bold'>
						Chatx
					</div>
				</div>
				<h1 className='text-2xl font-bold text-center mb-8'>Welcome Back!</h1>

				<form onSubmit={handleSubmit} className='space-y-4'>
					<input
						type='text'
						placeholder='Username'
						className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
						value={username}
						onChange={(e) => setUsername(e.target.value)}
					/>
					<input
						type='password'
						placeholder='Password'
						className='w-full h-12 px-5 rounded-2xl bg-light-bg dark:bg-gray-700 outline-none border-none'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>

					<button className='w-full bg-primary-blue text-white h-14 rounded-2xl font-bold text-lg mt-4'>
						{loading ? "Logging in..." : "Login"}
					</button>

					<p className='text-center text-sm text-gray-500 mt-4'>
						Don't have an account? <Link to='/signup' className='text-primary-blue'>Sign Up</Link>
					</p>
				</form>
			</div>
		</div>
	);
};
export default Login;