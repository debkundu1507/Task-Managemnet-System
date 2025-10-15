module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        'priority-high': '#dc2626', // red-600
        'priority-medium': '#f97316', // orange-500 (approx)
        'priority-low': '#16a34a', // green-600
      },
      spacing: {
        'badge-padding-x': '0.5rem',
        'badge-padding-y': '0.25rem',
      },
      borderRadius: {
        badge: '0.375rem',
      },
      fontSize: {
        badge: '0.75rem',
      },
      fontWeight: {
        badge: '600',
      },
    },
  },
  plugins: [],
};
