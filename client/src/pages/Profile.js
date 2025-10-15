import React, { useState, useEffect } from "react";
import ProfileSection from "../components/Profile/ProfileSection"; // Adjust path if needed

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [streakCount, setStreakCount] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchProfileData() {
      try {
        const res = await fetch("/api/user-overview", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch user data");
        }
        const data = await res.json();
        setUser(data.user);
        setStreakCount(data.streakCount);
      } catch (error) {
        console.error(error);
      }
    }
    if (token) fetchProfileData();
  }, [token]);

  // Handle task list filtering triggered from profile quick filters
  const handleFilter = (filter) => {
    console.log("Filter requested:", filter);
    // Implement task filtering logic or dispatch to global state
  };

  if (!user) {
    return (
      <div className="container mx-auto p-6">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <ProfileSection user={user} streakCount={streakCount} onFilter={handleFilter} />
    </div>
  );
};

export default ProfilePage;
