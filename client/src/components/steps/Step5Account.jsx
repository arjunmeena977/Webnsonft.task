import React, { useState } from 'react';

const Step5Account = ({ data, handleChange, handleSubmit, prevStep }) => {
    const [activeTab, setActiveTab] = useState('register'); // register or login

    const onFinalSubmit = (e) => {
        e.preventDefault();
        handleSubmit(activeTab); // Pass the mode to the main handler
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Account Setup</h2>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
                <button
                    className={`flex-1 py-2 px-4 text-center font-medium focus:outline-none ${activeTab === 'register'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('register')}
                >
                    Register (New User)
                </button>
                <button
                    className={`flex-1 py-2 px-4 text-center font-medium focus:outline-none ${activeTab === 'login'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    onClick={() => setActiveTab('login')}
                >
                    Login (Existing User)
                </button>
            </div>

            <form onSubmit={onFinalSubmit} className="space-y-6 mt-4">
                {activeTab === 'register' ? (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email *</label>
                            <input
                                type="email"
                                name="register_email"
                                value={data.register_email || (data.contactPerson_email || '')}
                                onChange={handleChange}
                                required={activeTab === 'register'}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Pre-filled from contact details if available.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Password *</label>
                                <input
                                    type="password"
                                    name="register_password"
                                    value={data.register_password || ''}
                                    onChange={handleChange}
                                    required={activeTab === 'register'}
                                    minLength={6}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Confirm Password *</label>
                                <input
                                    type="password"
                                    name="register_confirmPassword"
                                    value={data.register_confirmPassword || ''}
                                    onChange={handleChange}
                                    required={activeTab === 'register'}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="register_acceptTerms"
                                checked={data.register_acceptTerms || false}
                                onChange={(e) => handleChange({ target: { name: 'register_acceptTerms', value: e.target.checked } })}
                                required={activeTab === 'register'}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">
                                I accept the Terms and Conditions
                            </label>
                        </div>
                    </>
                ) : (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email *</label>
                            <input
                                type="email"
                                name="login_email"
                                value={data.login_email || ''}
                                onChange={handleChange}
                                required={activeTab === 'login'}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password *</label>
                            <input
                                type="password"
                                name="login_password"
                                value={data.login_password || ''}
                                onChange={handleChange}
                                required={activeTab === 'login'}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </>
                )}

                <div className="flex justify-between pt-4">
                    <button
                        type="button"
                        onClick={prevStep}
                        className="px-6 py-2 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 focus:outline-none"
                    >
                        Back
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                        {activeTab === 'register' ? 'Register & Submit' : 'Login & Submit'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Step5Account;
