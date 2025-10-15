import React from "react";

const StreakDisplay = ({ streakCount }) => {
  return (
    <div className="bg-indigo-600 text-white p-4 rounded-lg max-w-sm mx-auto mb-6 text-center">
      <p className="text-lg font-semibold">🔥 Current Streak</p>
      <p className="text-3xl font-bold">{streakCount || 0} Days</p>
    </div>
  );
};

export default StreakDisplay;
