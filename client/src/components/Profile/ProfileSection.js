import React from 'react';

// ProfileCard component
const ProfileCard = ({ user, streakCount, onFilter }) => (
  <div className="flex items-center gap-4 mb-4">
    <img
      src={user.avatar || "/default-avatar.png"}
      alt="Profile"
      className="w-16 h-16 rounded-full object-cover"
    />
    <div>
      <h2 className="text-xl font-semibold">{user.name || user.username}</h2>
      <p className="text-gray-600 text-sm">{user.email}</p>
      <div className="flex gap-2 mt-2">
        <button
          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold"
          onClick={() => onFilter({ priority: "High" })}
        >
          High Priority
        </button>
        <button
          className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold"
          onClick={() => onFilter({ overdue: true })}
        >
          Overdue Tasks
        </button>
        <button
          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold"
          onClick={() => onFilter({ dueToday: true })}
        >
          Due Today
        </button>
      </div>
    </div>
  </div>
);

// StreakDisplay component
const StreakDisplay = ({ streakCount }) => (
  <div className="bg-indigo-600 text-white py-3 px-4 rounded-lg text-center mb-4">
    <p className="text-lg font-semibold">🔥 Current Streak</p>
    <p className="text-3xl font-bold">{streakCount || 0} Days</p>
  </div>
);

// QuickFilters component
const QuickFilters = ({ onFilter }) => (
  <div className="flex justify-center gap-3">
    <button
      className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      onClick={() => onFilter({ priority: "High" })}
    >
      High Priority
    </button>
    <button
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      onClick={() => onFilter({ overdue: true })}
    >
      Overdue Tasks
    </button>
    <button
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      onClick={() => onFilter({ dueToday: true })}
    >
      Due Today
    </button>
  </div>
);

// Combined ProfileSection component
const ProfileSection = ({ user, streakCount, onFilter }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-sm mx-auto mb-6">
      <h1 className="text-2xl font-semibold mb-6 text-indigo-700">
        Welcome back, {user.username || user.name}!
      </h1>

      <ProfileCard user={user} streakCount={streakCount} onFilter={onFilter} />
      <StreakDisplay streakCount={streakCount} />
      <QuickFilters onFilter={onFilter} />
    </div>
  );
};

export default ProfileSection;
