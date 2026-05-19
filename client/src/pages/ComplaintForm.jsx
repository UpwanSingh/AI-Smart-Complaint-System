/**
 * Complaint Registration Form Page
 * Allows users to submit new complaints with all required fields
 * Fields: Name, Email, Title, Description, Category, Location
 * @module pages/ComplaintForm
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintsAPI } from '../services/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import {
  FiUser, FiMail, FiFileText, FiMapPin,
  FiSend, FiAlertCircle, FiTag
} from 'react-icons/fi';

const CATEGORIES = [
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Roads & Infrastructure',
  'Public Safety',
  'Noise Pollution',
  'Other'
];

const ComplaintForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    title: '',
    description: '',
    category: '',
    location: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await complaintsAPI.add(formData);
      toast.success('Complaint registered successfully!');
      navigate('/complaints');
    } catch (error) {
      const messages = error.response?.data?.messages;
      if (messages) {
        messages.forEach((msg) => toast.error(msg));
      } else {
        toast.error(error.response?.data?.error || 'Failed to register complaint');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <FiAlertCircle className="form-header-icon" />
          <h2>Register New Complaint</h2>
          <p>Fill in the details below to submit your complaint</p>
        </div>

        <form onSubmit={handleSubmit} className="complaint-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="name">
                <FiUser /> Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">
                <FiMail /> Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group full-width">
              <label htmlFor="title">
                <FiFileText /> Complaint Title
              </label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="Brief title describing the issue"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group full-width">
              <label htmlFor="description">
                <FiFileText /> Description
              </label>
              <textarea
                id="description"
                name="description"
                placeholder="Provide detailed description of the complaint..."
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
              />
            </div>

            <div className="input-group">
              <label htmlFor="category">
                <FiTag /> Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="location">
                <FiMapPin /> Location
              </label>
              <input
                id="location"
                type="text"
                name="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? (
              <span className="spinner-small"></span>
            ) : (
              <><FiSend /> Submit Complaint</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
