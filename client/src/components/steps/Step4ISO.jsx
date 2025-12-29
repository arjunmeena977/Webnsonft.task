import React from 'react';

const Step4ISO = ({ data, handleChange, nextStep, prevStep }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        nextStep();
    };

    const handleCheckboxChange = (e) => {
        // For arrays (interestedIsoTypes)
        const { name, value, checked } = e.target;
        if (name === 'iso_interestedIsoTypes') {
            let updatedList = [...(data.iso_interestedIsoTypes || [])];
            if (checked) {
                updatedList.push(value);
            } else {
                updatedList = updatedList.filter((item) => item !== value);
            }
            handleChange({ target: { name, value: updatedList } });
        } else {
            handleChange(e);
        }
    };


    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">ISO Certification Details</h2>

            <div className="flex items-center mb-6">
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        name="iso_isCertified"
                        checked={data.iso_isCertified === 'true' || data.iso_isCertified === true}
                        onChange={(e) => handleChange({ target: { name: 'iso_isCertified', value: e.target.checked } })}
                        className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    <span className="ml-3 text-sm font-medium text-gray-900">Is your company ISO Certified?</span>
                </label>
            </div>

            {(data.iso_isCertified === 'true' || data.iso_isCertified === true) ? (
                <div className="grid grid-cols-1 gap-6 animate-fadeIn">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">ISO Standard Type *</label>
                        <select
                            name="iso_standardType"
                            value={data.iso_standardType || ''}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">Select Standard</option>
                            <option value="ISO 9001">ISO 9001 (Quality Management)</option>
                            <option value="ISO 14001">ISO 14001 (Environmental)</option>
                            <option value="ISO 27001">ISO 27001 (Information Security)</option>
                            <option value="ISO 45001">ISO 45001 (Occupational Health)</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Certificate Number *</label>
                        <input
                            type="text"
                            name="iso_certNumber"
                            value={data.iso_certNumber || ''}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Issuing Body *</label>
                        <input
                            type="text"
                            name="iso_issuingBody"
                            value={data.iso_issuingBody || ''}
                            onChange={handleChange}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Issue Date *</label>
                            <input
                                type="date"
                                name="iso_issueDate"
                                value={data.iso_issueDate || ''}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Expiry Date *</label>
                            <input
                                type="date"
                                name="iso_expiryDate"
                                value={data.iso_expiryDate || ''}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Certificate File URL (Optional)</label>
                        <input
                            type="url"
                            name="iso_certFileUrl"
                            value={data.iso_certFileUrl || ''}
                            onChange={handleChange}
                            placeholder="https://..."
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 animate-fadeIn">
                    <div>
                        <p className="block text-sm font-medium text-gray-700 mb-2">Are you applying for ISO?</p>
                        <div className="flex gap-4">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="iso_applyingForIso"
                                    value="true"
                                    checked={data.iso_applyingForIso === 'true' || data.iso_applyingForIso === true}
                                    onChange={(e) => handleChange({ target: { name: 'iso_applyingForIso', value: true } })}
                                    className="mr-2"
                                />
                                Yes
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    name="iso_applyingForIso"
                                    value="false"
                                    checked={data.iso_applyingForIso === 'false' || data.iso_applyingForIso === false}
                                    onChange={(e) => handleChange({ target: { name: 'iso_applyingForIso', value: false } })}
                                    className="mr-2"
                                />
                                No
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Interested ISO Types</label>
                        <div className="space-y-2">
                            {['ISO 9001', 'ISO 14001', 'ISO 27001', 'ISO 45001'].map((type) => (
                                <label key={type} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        name="iso_interestedIsoTypes"
                                        value={type}
                                        checked={(data.iso_interestedIsoTypes || []).includes(type)}
                                        onChange={handleCheckboxChange}
                                        className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    {type}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-between mt-6">
                <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-2 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 focus:outline-none"
                >
                    Back
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Next
                </button>
            </div>
        </form>
    );
};

export default Step4ISO;
