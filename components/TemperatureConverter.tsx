import React from "react";

interface TemperatureConverterProps {
  celsius: number;
  fahrenheit: number;
}

export default function TemperatureConverter({
  celsius,
  fahrenheit,
}: TemperatureConverterProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-orange-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M13.293 9.293a1 1 0 011.414 0l2 2a1 1 0 010 1.414l-2 2a1 1 0 01-1.414-1.414L14.586 12H9a1 1 0 110-2h5.586l-1.293-1.293a1 1 0 010-1.414zM4 12a1 1 0 011-1h3a1 1 0 110 2H5a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Temperature Conversion
          </h3>
          <p className="text-sm text-gray-600">Celsius to Fahrenheit</p>
        </div>
      </div>

      <div className="flex justify-between items-center bg-gray-50 rounded-lg p-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{celsius}°C</div>
          <div className="text-sm text-gray-500">Celsius</div>
        </div>
        <div className="mx-4">
          <svg
            className="w-6 h-6 text-orange-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{fahrenheit}°F</div>
          <div className="text-sm text-gray-500">Fahrenheit</div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
          <span className="text-sm text-gray-600 font-medium">
            Conversion completed successfully
          </span>
        </div>
      </div>
    </div>
  );
}
