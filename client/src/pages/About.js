import React from "react";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h1 className="text-3xl font-bold mb-4 text-indigo-700">About This Task Management System</h1>
      <p className="mb-4 text-gray-700 leading-relaxed">
        This Task Management System is an advanced productivity tool designed to help users organize, prioritize, and track their daily and long-term tasks efficiently.
      </p>
      <h2 className="text-2xl font-semibold mb-2 text-indigo-600">Key Features</h2>
      <ul className="list-disc list-inside mb-4 text-gray-700">
        <li><strong>Priority-Based Task Management:</strong> Users can assign priorities (Low, Medium, High) to tasks, which are color-coded for immediate visual emphasis. This helps users focus on urgent and important activities.</li>
        <li><strong>Calendar View Integration:</strong> Tasks can be viewed on a built-in calendar interface, allowing users to visualize deadlines and plan their schedules effectively. Easy toggling between list and calendar views enhances usability.</li>
        <li><strong>Streak Tracker System:</strong> The system encourages consistent productivity by tracking daily task completion streaks and celebrating milestones. This gamification element motivates users to maintain regular task management habits.</li>
        <li><strong>Responsive Sidebar Navigation:</strong> A clean, user-friendly sidebar enables quick access to profile, task creation, system overview, support contact, and logout options, streamlining navigation on all device sizes.</li>
        <li><strong>Category and Filtering Options:</strong> Advanced filters allow tasks to be organized by category, status, and priority, delivering customized task views based on users' current focus.</li>
        <li><strong>Secure User Authentication:</strong> Robust user signup and login with JWT authentication protect data confidentiality and ensure personalized user sessions.</li>
        <li><strong>Modern UI with Dark/Light Mode:</strong> The interface, built with React and Tailwind CSS, delivers a clean, responsive, and visually appealing user experience, including drag-and-drop task reordering and task archiving.</li>
      </ul>
      <p className="text-gray-700 leading-relaxed">
        This system is designed to improve task tracking efficiency while promoting positive productivity behaviors through intuitive design and motivational features.
      </p>
    </div>
  );
};

export default About;
