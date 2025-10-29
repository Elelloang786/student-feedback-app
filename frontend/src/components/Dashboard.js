import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalFeedback: 0,
    averageRating: 0,
    totalCourses: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/feedback/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Feedback Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Feedback</h3>
          <div className="stat-number">{stats.totalFeedback}</div>
          <p>Total submissions received</p>
        </div>
        
        <div className="stat-card">
          <h3>Average Rating</h3>
          <div className="stat-number">
            {stats.averageRating ? stats.averageRating.toFixed(1) : '0.0'}
          </div>
          <p>Out of 5 stars</p>
        </div>
        
        <div className="stat-card">
          <h3>Courses Rated</h3>
          <div className="stat-number">{stats.totalCourses}</div>
          <p>Different courses reviewed</p>
        </div>
      </div>

      <div className="dashboard-info">
        <h3>About the Feedback System</h3>
        <p>
          This system allows students to submit feedback for their courses. 
          The feedback helps improve course quality and teaching methods.
        </p>
        <ul>
          <li>Submit honest and constructive feedback</li>
          <li>Rate courses from 1 to 5 stars</li>
          <li>View all submitted feedback</li>
          <li>Track overall course ratings</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;