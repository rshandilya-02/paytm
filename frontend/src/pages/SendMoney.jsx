// SendMoney.jsx
import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const SendMoney = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [amount, setAmount] = useState(1);

    // keep your original console.log for debugging
    const firstName = state?.firstName;
    const lastName = state?.lastName;
    const email = state?.email;
    console.log(firstName);

    // Helper for initials avatar
    const initials = `${(firstName || '').trim()[0] ?? ''}${(lastName || '').trim()[0] ?? ''}`.toUpperCase() || '?';

    const startTransaction = async() => {
        const api = 'http://localhost:4000/api/v1/sendMoney';

        // localStorage.setItem('email', 'rishshan2203@gmail.com');

        const data = {
            to: email,
            from: 'rishshan2203@gmail.com',
            amount: amount
        };

        const response = await axios({
            method: "POST",
            url: api,
            headers: {
                "authorization": localStorage.getItem("user_token")
            },
            data: data
        });
        // console.log('response is ', response);
        if (response.status === 200) {
            toast.success("transaction successfull");
            navigate('/');
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="px-6 py-4 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold shadow-md">
                            {initials}
                        </div>
                        <div className="flex-1">
                            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                {firstName || email || 'Unknown Recipient'}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-300 truncate">
                                {email ?? 'No email provided'}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-400">Verified</div>
                            <div className="text-sm font-medium text-green-600">✓</div>
                        </div>
                    </div>

                    <div className="px-6 pb-6">
                        {/* Balance / small hint row */}
                        {/* <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                            <div>Available balance</div>
                            <div className="font-medium text-gray-800 dark:text-gray-100">₹ 12,345.67</div>
                        </div> */}

                        {/* Amount input */}
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Enter amount</label>
                        <div className="flex items-center">
                            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-700">
                                ₹
                            </span>
                            <input
                                type="number"
                                inputMode="numeric"
                                step="1"
                                min="1"
                                placeholder="0"
                                onInput={(e) => {
                                    // remove any '.' or non-digit characters
                                    e.target.value = e.target.value.replace(/\D/g, '');
                                }}
                                onChange={(e)=>setAmount(e.target.value)}
                                value={amount}
                                className="flex-1 px-3 py-3 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
                                aria-label="Amount"
                            />

                        </div>

                        {/* quick amounts */}
                        <div className="flex gap-2 mt-3">
                            {['100', '250', '500'].map((amt) => (
                                <button
                                    key={amt}
                                    type="button"
                                    className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100"
                                    onClick={() => setAmount(amt) }
                                >
                                    ₹{amt}
                                </button>
                            ))}
                        </div>

                        {/* note / help text */}
                        <p className="text-xs text-gray-400 mt-3">
                            You are sending to <span className="font-medium text-gray-700 dark:text-gray-200">{email ?? '—'}</span>.
                            Transactions may take a few moments.
                        </p>

                        {/* actions */}
                        <div className="mt-5 flex items-center gap-3 justify-end">
                            <button
                                type="button"
                                className="px-4 py-2 rounded-md text-sm bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200"
                                onClick={() => window.history.back()}
                            >
                                Cancel
                            </button>

                            {/* Send button is intentionally inert (no send logic) */}
                            <button
                                type="button"
                                className="px-5 py-2 rounded-md text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300"
                                onClick={startTransaction}
                                aria-label="Confirm Send"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer small card */}
                <div className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                    Tip: you can click a quick amount to fill the input
                </div>
            </div>
        </div>
    );
};

export default SendMoney;
