import React, { useState } from 'react';
import debounce from 'lodash.debounce';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { useRef } from 'react';

const SearchBar = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);

    const abortRef = useRef(null);

    const filterSearch = debounce(async (e) => {
        if (!e.target.value || e.target.value.trim() === '') return;
        const response = await axios({
            method: 'GET',
            url: `http://localhost:4000/api/v1/bulkUserData?params=${e.target.value.trim()}`,
            data: e.target.value,
        });
        setUsers(response.data.data);
    }, 500);

    const sendMoney = (firstName, lastName, email) => {
        if (!firstName || !lastName || !email) return;
        navigate('/sendMoney', { state: { firstName, lastName, email } });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-indigo-50 flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Search User to Send Money</h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                    <label htmlFor="filter_names" className="text-gray-700 font-medium">Username / Email</label>
                    <input
                        id="filter_names"
                        type="text"
                        placeholder="Enter user name"
                        onChange={filterSearch}
                        className="w-full sm:w-64 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
                        <thead className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white uppercase text-xs font-semibold tracking-wider">
                            <tr>
                                <th className="px-4 py-3 text-left">First Name</th>
                                <th className="px-4 py-3 text-left">Last Name</th>
                                <th className="px-4 py-3 text-left">Email</th>
                                <th className="px-4 py-3 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {users && users.length > 0 ? (
                                users.map((user, index) => (
                                    <tr
                                        key={user.email}
                                        className={`hover:bg-indigo-50 transition-colors ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                                            }`}
                                    >
                                        <td className="px-4 py-3 text-gray-800 font-medium">{user.firstName}</td>
                                        <td className="px-4 py-3 text-gray-800 font-medium">{user.lastName}</td>
                                        <td className="px-4 py-3 text-gray-600">{user.email}</td>
                                        <td className="px-4 py-3 text-center">
                                            <button
                                                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-400 transition-all"
                                                onClick={() => sendMoney(user.firstName, user.lastName, user.email)}
                                            >
                                                Send Money 💸
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center text-gray-500 py-6">
                                        No users found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
