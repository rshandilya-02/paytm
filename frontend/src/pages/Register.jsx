import axios from 'axios';
import HeaderAuth from '../components/HeaderAuth';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Register = () => {
    const baseUrl = "http://localhost:4000/api/v1/";
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    const submit = async (data) => {
        try {
            const response = await axios({
                method: 'post',
                url: baseUrl + 'signUp',
                data: data,
            });
            if (response.status === 200) {
                toast.success('Registration successful');
                navigate('/login');
            }
        } catch (error) {
            toast.error('Sign up failed');
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-indigo-100 p-6">
            <div className="bg-white shadow-lg border border-gray-200 rounded-2xl w-full max-w-md p-8 flex flex-col items-center">
                <HeaderAuth heading="Sign Up" />
                <form
                    onSubmit={handleSubmit(submit)}
                    className="w-full flex flex-col gap-5 mt-6"
                >
                    <div className="flex flex-col">
                        <label
                            htmlFor="firstName"
                            className="text-sm font-medium text-gray-700 mb-1"
                        >
                            First Name
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            {...register('firstName', { required: true, maxLength: 35 })}
                            placeholder="Enter your first name"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label
                            htmlFor="lastName"
                            className="text-sm font-medium text-gray-700 mb-1"
                        >
                            Last Name
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            {...register('lastName', { required: true, maxLength: 25 })}
                            placeholder="Enter your last name"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            {...register('email', { required: true })}
                            placeholder="Enter your email"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-gray-700 mb-1"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            {...register('password', { required: true })}
                            placeholder="Enter your password"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>

                    <input
                        type="submit"
                        value="Register"
                        className="mt-4 w-full bg-indigo-600 text-white font-semibold py-2 rounded-md cursor-pointer hover:bg-indigo-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </form>

                <div className="mt-6 text-sm text-gray-500">
                    Already have an account?{' '}
                    <span
                        onClick={() => navigate('/login')}
                        className="text-indigo-600 font-semibold cursor-pointer hover:underline"
                    >
                        Sign In
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Register;
