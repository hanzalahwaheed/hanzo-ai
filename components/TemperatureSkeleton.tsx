import React from 'react';

interface TemperatureSkeletonProps {
  temperature?: number;
}

export default function TemperatureSkeleton({ temperature }: TemperatureSkeletonProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <div className="animate-pulse bg-orange-300 rounded h-6 w-6"></div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Temperature Conversion</h3>
          <p className="text-sm text-gray-600">Fahrenheit to Celsius</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center bg-gray-50 rounded-lg p-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {temperature !== undefined ? `${temperature}°F` : (
              <div className="bg-gray-200 rounded h-8 w-16 animate-pulse mx-auto"></div>
            )}
          </div>
          <div className="text-sm text-gray-500">Fahrenheit</div>
        </div>
        <div className="mx-4">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-orange-600"></div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">
            <div className="bg-gray-200 rounded h-8 w-16 animate-pulse mx-auto"></div>
          </div>
          <div className="text-sm text-gray-500">Celsius</div>
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-orange-600 mr-2"></div>
          <span className="text-sm text-gray-600 font-medium">Converting temperature...</span>
        </div>
      </div>
    </div>
  );
}
