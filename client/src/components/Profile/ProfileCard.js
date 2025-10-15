import React from "react";

const ProfileCard = ({ user, streakCount, onFilter }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 w-full max-w-sm mx-auto mb-6">
      {/* User Info */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={user.avatar || "/default-avatar.png"}
          alt="Profile"
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h2 className="text-xl font-semibold">{user.name || user.username}</h2>
          <p className="text-gray-600 text-sm">{user.email}</p>
        </div>
      </div>

      {/* Streak and Productivity Stats */}
      <div className="mb-4">
        <p className="text-indigo-600 font-semibold text-lg flex items-center gap-2">
          <span>🔥</span> Current Streak: {streakCount || 0} Days
        </p>
        <div className="flex gap-2 mt-2">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
            onClick={() => onFilter({ priority: "High" })}
          >
            High Priority
          </span>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
            onClick={() => onFilter({ overdue: true })}
          >
            Overdue Tasks
          </span>
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
            onClick={() => onFilter({ dueToday: true })}
          >
            Due Today
          </span>
        </div>
      </div>

      {/* Motivational message */}
      <p className="text-gray-700 italic mb-4">
        {streakCount > 3
          ? "Keep up the great momentum! You're on a roll 🔥"
          : "Let's build that streak! Complete more tasks today!"}
      </p>
    </div>
  );
};

export default ProfileCard;
