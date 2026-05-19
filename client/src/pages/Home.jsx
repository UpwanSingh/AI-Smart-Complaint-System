/**
 * Home Page
 * Landing page with system overview and quick action cards
 * @module pages/Home
 */

import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiFileText, FiList, FiCpu, FiShield, FiArrowRight } from 'react-icons/fi';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <FiFileText />,
      title: 'Register Complaint',
      description: 'Submit your complaint with detailed information and category classification.',
      link: '/complaints/new',
      color: '#6366f1'
    },
    {
      icon: <FiList />,
      title: 'Track Complaints',
      description: 'View, filter, and search all complaints. Monitor status in real-time.',
      link: '/complaints',
      color: '#8b5cf6'
    },
    {
      icon: <FiCpu />,
      title: 'AI Analysis',
      description: 'AI-powered priority detection, department recommendation, and auto-responses.',
      link: '/complaints',
      color: '#a855f7'
    },
    {
      icon: <FiShield />,
      title: 'Secure System',
      description: 'JWT authentication with bcrypt password hashing for secure access.',
      link: '#',
      color: '#ec4899'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">AI-Powered System</div>
          <h1>
            Smart Complaint
            <span className="gradient-text"> Management</span>
          </h1>
          <p className="hero-subtitle">
            An intelligent MERN Stack application that leverages AI to classify complaint priority,
            generate automated responses, and recommend the concerned department.
          </p>
          <div className="hero-actions">
            <Link to="/complaints/new" className="btn btn-primary btn-lg">
              <FiFileText /> Register Complaint
            </Link>
            <Link to="/complaints" className="btn btn-outline btn-lg">
              <FiList /> View Complaints
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="status-dot critical"></span>
            <span>Critical Priority</span>
          </div>
          <div className="floating-card card-2">
            <span className="status-dot high"></span>
            <span>AI Analyzing...</span>
          </div>
          <div className="floating-card card-3">
            <span className="status-dot resolved"></span>
            <span>Resolved ✓</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">System Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link to={feature.link} key={index} className="feature-card" style={{ '--accent': feature.color }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow"><FiArrowRight /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-section">
        <h2 className="section-title">Built With</h2>
        <div className="tech-grid">
          {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenRouter AI', 'JWT Auth'].map((tech) => (
            <div className="tech-badge" key={tech}>{tech}</div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
