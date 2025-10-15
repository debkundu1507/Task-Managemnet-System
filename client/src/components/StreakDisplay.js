import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

const StreakDisplay = () => {
  const [streak, setStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Fetch streak count
    const fetchStreak = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/tasks/streak', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setStreak(data.streakCount);
      if (data.streakCount === 7 || data.streakCount === 30) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    };
    fetchStreak();
  }, []);

  return (
    <div className="text-center text-indigo-700 font-semibold text-lg my-4">
      {showConfetti && <Confetti />}
      🔥 Current Streak: {streak} Days
    </div>
  );
};

export default StreakDisplay;
