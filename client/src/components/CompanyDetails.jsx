import React from 'react';

const CompanyDetails = ({ data, onLogout }) => {
    if (!data) return <div className="text-center p-10">Loading company details...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-6">

                {/* Header Section */}
                <div className="bg-white rounded-lg shadow-md p-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{data.name}</h1>
                        <p className="text-gray-500">{data.type} • {data.industry}</p>
                    </div>
                    <button
                        onClick={onLogout}
                        className="px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-50 transition-colors"
                    >
                        Logout
                    </button>
                </div>

                {/* Grid Layout for Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* General Info */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">General Information</h2>
                        <div className="space-y-3">
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Website</span>
                                <a href={data.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                    {data.website || 'N/A'}
                                </a>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Company Email</span>
                                <span className="text-gray-700">{data.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Person */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Contact Person</h2>
                        <div className="space-y-3">
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Name</span>
                                <span className="text-gray-700">{data.contactPerson?.fullName}</span>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Designation</span>
                                <span className="text-gray-700">{data.contactPerson?.designation}</span>
                            </div>
                            <div className="flex gap-4">
                                <div>
                                    <span className="block text-xs font-medium text-gray-400 uppercase">Mobile</span>
                                    <span className="text-gray-700">{data.contactPerson?.mobile}</span>
                                </div>
                                <div>
                                    <span className="block text-xs font-medium text-gray-400 uppercase">Alt Phone</span>
                                    <span className="text-gray-700">{data.contactPerson?.alternatePhone || '-'}</span>
                                </div>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Email</span>
                                <span className="text-gray-700">{data.contactPerson?.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Address */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Address</h2>
                        <div className="text-gray-700">
                            <p>{data.address?.line1}</p>
                            <p>{data.address?.city}, {data.address?.state}</p>
                            <p>{data.address?.pincode}</p>
                            <p>{data.address?.country}</p>
                        </div>
                    </div>

                    {/* Legal Details */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Legal Details</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-500">GST:</span>
                                <span className="font-mono text-gray-800">{data.legal?.gst}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">PAN:</span>
                                <span className="font-mono text-gray-800">{data.legal?.pan}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">CIN:</span>
                                <span className="font-mono text-gray-800">{data.legal?.cin}</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* ISO Details (Full Width) */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">ISO Certification</h2>
                    {data.iso?.isCertified ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Standard Type</span>
                                <span className="text-green-600 font-medium">{data.iso.standardType}</span>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Certificate Number</span>
                                <span className="text-gray-700">{data.iso.certNumber}</span>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Issuing Body</span>
                                <span className="text-gray-700">{data.iso.issuingBody}</span>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Issue Date</span>
                                <span className="text-gray-700">{data.iso.issueDate ? new Date(data.iso.issueDate).toLocaleDateString() : 'N/A'}</span>
                            </div>
                            <div>
                                <span className="block text-xs font-medium text-gray-400 uppercase">Expiry Date</span>
                                <span className="text-gray-700">{data.iso.expiryDate ? new Date(data.iso.expiryDate).toLocaleDateString() : 'N/A'}</span>
                            </div>
                            {data.iso.certFileUrl && (
                                <div>
                                    <span className="block text-xs font-medium text-gray-400 uppercase">Certificate File</span>
                                    <a href={data.iso.certFileUrl} className="text-blue-500 hover:underline">View Document</a>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-400">
                            <p className="text-orange-700 font-medium">Not Certified</p>
                            <p className="text-sm text-orange-600 mt-1">Applying for ISO: {data.iso?.applyingForIso ? 'Yes' : 'No'}</p>
                            {data.iso?.interestedIsoTypes?.length > 0 && (
                                <p className="text-sm text-orange-600 mt-1">Interested in: {data.iso.interestedIsoTypes.join(', ')}</p>
                            )}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default CompanyDetails;
