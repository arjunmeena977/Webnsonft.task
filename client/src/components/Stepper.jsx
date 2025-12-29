import React from 'react';

const Stepper = ({ currentStep, steps }) => {
    return (
        <div className="w-full py-6">
            <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                    <div key={index} className="flex items-center">
                        <div
                            className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold transition-colors duration-300 ${index + 1 <= currentStep
                                    ? 'bg-blue-600 border-blue-600 text-white'
                                    : 'bg-white border-gray-300 text-gray-500'
                                }`}
                        >
                            {index + 1}
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`w-12 h-1 mx-2 transition-colors duration-300 ${index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                                    }`}
                            ></div>
                        )}
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-2">
                <span className="text-sm font-medium text-gray-700">
                    {steps[currentStep - 1]}
                </span>
            </div>
        </div>
    );
};

export default Stepper;
