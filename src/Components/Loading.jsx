import React from "react";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <div className="text-center">
        {/* Simple Spinner */}
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

        {/* Loading Text */}
        <p className="text-lg font-medium text-base-content">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
