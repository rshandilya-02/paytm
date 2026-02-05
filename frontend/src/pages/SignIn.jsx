import React from 'react';
import HeaderAuth from '../components/HeaderAuth';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const SignIn = () => {
    const baseUrl = "http://localhost:4000/api/v1/";
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const submitHandler = async (data) => {
        try {
            const response = await axios({
                method: "post",
                url: baseUrl + 'signin',
                data: data
            });
            if (response.status === 200) {
                toast.success("Logged in successfully");
                localStorage.setItem("user_token", response.data.token);
                navigate('/');
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-6">
            <div className="bg-white shadow-lg border border-gray-200 rounded-2xl w-full max-w-md p-8 flex flex-col items-center">
                <HeaderAuth heading="Sign In" />
                <form onSubmit={handleSubmit(submitHandler)} className="w-full flex flex-col gap-5 mt-6">
                    <div className="flex flex-col">
                        <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            {...register("email", { required: true })}
                            placeholder="Enter your email"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            {...register("password", { required: true })}
                            placeholder="Enter your password"
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
                        />
                    </div>
                    <input
                        type="submit"
                        value="Sign In"
                        className="mt-4 w-full bg-indigo-600 text-white font-semibold py-2 rounded-md cursor-pointer hover:bg-indigo-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </form>
                <div className="mt-6 text-sm text-gray-500">
                    Don{"'"}t have an account?{" "}
                    <span
                        onClick={() => navigate('/register')}
                        className="text-indigo-600 font-semibold cursor-pointer hover:underline"
                    >
                        Sign Up
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
