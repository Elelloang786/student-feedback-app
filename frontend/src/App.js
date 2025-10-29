import React, { useState, useEffect } from "react";
import "./styles/App.css";

const API_BASE_URL = "http://localhost:5000/api";

// Footer Component
const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <p>Limkokwing University | Email: limkokwing@gmail.com | Phone: +266 1234 5678</p>
        <p>&copy; 2024 Student Feedback System. All rights reserved.</p>
      </div>
    </footer>
  );
};

// Landing Page Component
const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="logo-container">
            <div className="university-logo">🎓</div>
            <h1>Student Feedback System</h1>
          </div>
          <p className="hero-subtitle">
            Empowering Student Voices at <span className="highlight">Limkokwing University</span>
          </p>
          <div className="hero-features">
            <div className="feature feature-1">
              <div className="feature-icon"></div>
              <h3>Share Your Voice</h3>
              <p>Provide constructive feedback to help improve courses and teaching methods</p>
            </div>
            <div className="feature feature-2">
              <div className="feature-icon"></div>
              <h3>Track Progress</h3>
              <p>Monitor how your feedback contributes to positive changes in education</p>
            </div>
            <div className="feature feature-3">
              <div className="feature-icon"></div>
              <h3>Safe & Anonymous</h3>
              <p>Your feedback is confidential and helps create better learning experiences</p>
            </div>
          </div>
          <div className="cta-section">
            <h3>Ready to Make a Difference?</h3>
            <div className="cta-buttons">
              <button className="cta-button primary" onClick={() => onNavigate("submit")}>
                ✨ Submit Feedback
              </button>
              <button className="cta-button secondary" onClick={() => onNavigate("dashboard")}>
                View Insights
              </button>
            </div>
          </div>
          <div className="stats-preview">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Students Empowered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Courses Improved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [feedback, setFeedback] = useState([]);
  const [formData, setFormData] = useState({
    studentName: "",
    courseCode: "", 
    comments: "",
    rating: "3"
  });

  const fetchFeedback = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/feedback`);
      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        alert("Feedback submitted successfully!");
        setFormData({ studentName: "", courseCode: "", comments: "", rating: "3" });
        fetchFeedback();
        setCurrentView("view");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this feedback?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/feedback/${id}`, {
          method: "DELETE",
        });
        
        if (response.ok) {
          alert("Feedback deleted successfully!");
          fetchFeedback();
        }
      } catch (error) {
        console.error("Error deleting feedback:", error);
      }
    }
  };

  useEffect(() => {
    if (currentView !== "landing") {
      fetchFeedback();
    }
  }, [currentView]);

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const handleBackToHome = () => {
    setCurrentView("landing");
  };

  const renderView = () => {
    switch(currentView) {
      case "landing":
        return <LandingPage onNavigate={handleNavigate} />;
      
      case "dashboard":
        return (
          <div>
            <div className="page-header">
              <h2>Dashboard Overview</h2>
              <button className="back-home-btn" onClick={handleBackToHome}>
             Back to Home
              </button>
            </div>
            <div className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-number">{feedback.length}</div>
                <div className="stat-label">Total Feedback</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {feedback.length > 0 ? (feedback.reduce((sum, item) => sum + item.rating, 0) / feedback.length).toFixed(1) : "0.0"}
                </div>
                <div className="stat-label">Average Rating</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {new Set(feedback.map(item => item.courseCode)).size}
                </div>
                <div className="stat-label">Courses Rated</div>
              </div>
            </div>
          </div>
        );
      
      case "submit":
        return (
          <div>
            <div className="page-header">
              <h2>Submit Feedback</h2>
              <button className="back-home-btn" onClick={handleBackToHome}>
                 Back to Home
              </button>
            </div>
            <div className="form-container">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Student Name</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="Enter your name"
                    value={formData.studentName}
                    onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Course Code</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="e.g., CS101, MATH202"
                    value={formData.courseCode}
                    onChange={(e) => setFormData({...formData, courseCode: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Comments</label>
                  <textarea 
                    className="form-input"
                    placeholder="Share your feedback about the course..."
                    value={formData.comments}
                    onChange={(e) => setFormData({...formData, comments: e.target.value})}
                    required
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Rating</label>
                  <select 
                    className="form-input"
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: e.target.value})}
                  >
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                </div>
                <button type="submit" className="submit-btn">Submit Feedback</button>
              </form>
            </div>
          </div>
        );
      
      case "view":
        return (
          <div>
            <div className="page-header">
              <h2>View Feedback</h2>
              <button className="back-home-btn" onClick={handleBackToHome}>
                Back to Home
              </button>
            </div>
            <button className="refresh-btn" onClick={fetchFeedback}>Refresh</button>
            <div className="feedback-list">
              {feedback.length === 0 ? (
                <div className="empty-state">No feedback submitted yet.</div>
              ) : (
                feedback.map(item => (
                  <div key={item.id} className="feedback-card">
                    <div className="course-header">
                      <h3 className="course-code">{item.courseCode}</h3>
                      <div className="rating">{item.rating}/5</div>
                    </div>
                    <p className="comments">"{item.comments}"</p>
                    <div className="feedback-footer">
                      <span className="student-name">By: {item.studentName}</span>
                      <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                    <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App">
      {currentView !== "landing" && (
        <>
          <h1>Student Feedback System</h1>
          <div className="nav-buttons">
            <button 
              className={`nav-btn ${currentView === "dashboard" ? "active" : ""}`}
              onClick={() => setCurrentView("dashboard")}
            >
              Dashboard
            </button>
            <button 
              className={`nav-btn ${currentView === "submit" ? "active" : ""}`}
              onClick={() => setCurrentView("submit")}
            >
              Submit Feedback
            </button>
            <button 
              className={`nav-btn ${currentView === "view" ? "active" : ""}`}
              onClick={() => setCurrentView("view")}
            >
              View Feedback
            </button>
          </div>
          <div className="content-area">
            {renderView()}
          </div>
        </>
      )}
      
      {currentView === "landing" && renderView()}
      
      <Footer />
    </div>
  );
}

export default App;