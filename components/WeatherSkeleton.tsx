import React from "react";

interface WeatherSkeletonProps {
  location?: string;
}

export default function WeatherSkeleton({ location }: WeatherSkeletonProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <div className="animate-pulse bg-blue-300 rounded h-6 w-6"></div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {location || (
                <div className="bg-gray-200 rounded h-6 w-24 animate-pulse"></div>
              )}
            </h3>
            <p className="text-sm text-gray-600">Current Weather</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">
            <div className="bg-gray-200 rounded h-9 w-16 animate-pulse"></div>
          </div>
          <div className="text-sm text-gray-500">Loading...</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600 mr-2"></div>
          <span className="text-sm text-gray-600 font-medium">
            Fetching weather data...
          </span>
        </div>
      </div>
    </div>
  );
}
