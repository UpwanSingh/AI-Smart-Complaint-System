/**
 * Complaint Detail / Status Update Page
 * Displays full complaint details and allows status updates
 * Includes AI analysis trigger and result display
 * @module pages/ComplaintDetail
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { complaintsAPI, aiAPI } from '../services/api';
import { toast } from 'react-toastify';
import {
  FiUser, FiMail, FiMapPin, FiTag, FiClock,
  FiArrowLeft, FiSave, FiCpu, FiAlertTriangle,
  FiCheckCircle, FiLoader
} from 'react-icons/fi';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  /**
   * Fetch single complaint by ID
   */
  const fetchComplaint = async () => {
    try {
      const response = await complaintsAPI.getById(id);
      setComplaint(response.data.data);
      setNewStatus(response.data.data.status);
    } catch (error) {
      toast.error('Complaint not found');
      navigate('/complaints');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update complaint status
   */
  const handleStatusUpdate = async () => {
    setUpdating(true);
    try {
      const response = await complaintsAPI.update(id, { status: newStatus });
      setComplaint(response.data.data);
      toast.success('Status updated successfully!');
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  /**
   * Trigger AI analysis on this complaint
   */
  const handleAIAnalysis = async () => {
    setAnalyzing(true);
    try {
      const response = await aiAPI.analyze({ complaintId: id });
      // Refresh complaint to get updated AI analysis
      await fetchComplaint();
      toast.success('AI analysis completed!');
    } catch (error) {
      toast.error('AI analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  /**
   * Get status badge class
   */
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'In Progress': return 'status-progress';
      case 'Resolved': return 'status-resolved';
      default: return '';
    }
  };

  /**
   * Get priority color for AI analysis
   */
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return '#ef4444';
      case 'High': return '#f97316';
      case 'Medium': return '#eab308';
      case 'Low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading complaint details...</p>
      </div>
    );
  }

  if (!complaint) return null;

  return (
    <div className="detail-page">
      <Link to="/complaints" className="back-link">
        <FiArrowLeft /> Back to Complaints
      </Link>

      <div className="detail-grid">
        {/* Main Complaint Details */}
        <div className="detail-card main-detail">
          <div className="detail-card-header">
            <h2>{complaint.title}</h2>
            <span className={`status-badge ${getStatusClass(complaint.status)}`}>
              {complaint.status}
            </span>
          </div>

          <div className="detail-body">
            <div className="detail-section">
              <h4>Description</h4>
              <p>{complaint.description}</p>
            </div>

            <div className="detail-info-grid">
              <div className="detail-info">
                <FiUser className="detail-info-icon" />
                <div>
                  <span className="label">Name</span>
                  <span className="value">{complaint.name}</span>
                </div>
              </div>
              <div className="detail-info">
                <FiMail className="detail-info-icon" />
                <div>
                  <span className="label">Email</span>
                  <span className="value">{complaint.email}</span>
                </div>
              </div>
              <div className="detail-info">
                <FiTag className="detail-info-icon" />
                <div>
                  <span className="label">Category</span>
                  <span className="value">{complaint.category}</span>
                </div>
              </div>
              <div className="detail-info">
                <FiMapPin className="detail-info-icon" />
                <div>
                  <span className="label">Location</span>
                  <span className="value">{complaint.location}</span>
                </div>
              </div>
              <div className="detail-info">
                <FiClock className="detail-info-icon" />
                <div>
                  <span className="label">Submitted</span>
                  <span className="value">
                    {new Date(complaint.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Update Panel */}
        <div className="detail-card status-card">
          <h3><FiCheckCircle /> Update Status</h3>
          <div className="status-update-form">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="status-select"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button
              onClick={handleStatusUpdate}
              className="btn btn-primary btn-full"
              disabled={updating || newStatus === complaint.status}
            >
              {updating ? <span className="spinner-small"></span> : <><FiSave /> Update Status</>}
            </button>
          </div>
        </div>

        {/* AI Analysis Panel */}
        <div className="detail-card ai-card">
          <h3><FiCpu /> AI Analysis</h3>

          {complaint.aiAnalysis?.priority ? (
            <div className="ai-results">
              <div className="ai-result-item">
                <span className="ai-label">
                  <FiAlertTriangle /> Priority Level
                </span>
                <span
                  className="ai-value priority-value"
                  style={{ color: getPriorityColor(complaint.aiAnalysis.priority) }}
                >
                  {complaint.aiAnalysis.priority}
                </span>
              </div>

              <div className="ai-result-item">
                <span className="ai-label">🏢 Recommended Department</span>
                <span className="ai-value">{complaint.aiAnalysis.department}</span>
              </div>

              <div className="ai-result-item">
                <span className="ai-label">📝 Summary</span>
                <p className="ai-text">{complaint.aiAnalysis.summary}</p>
              </div>

              <div className="ai-result-item">
                <span className="ai-label">💬 Auto-Generated Response</span>
                <p className="ai-text response-text">{complaint.aiAnalysis.autoResponse}</p>
              </div>

              <button
                onClick={handleAIAnalysis}
                className="btn btn-outline btn-full"
                disabled={analyzing}
              >
                {analyzing ? (
                  <><FiLoader className="spin" /> Re-analyzing...</>
                ) : (
                  <><FiCpu /> Re-Analyze with AI</>
                )}
              </button>
            </div>
          ) : (
            <div className="ai-empty">
              <FiCpu style={{ fontSize: '2rem', opacity: 0.4 }} />
              <p>No AI analysis yet. Click below to analyze this complaint.</p>
              <button
                onClick={handleAIAnalysis}
                className="btn btn-primary btn-full"
                disabled={analyzing}
              >
                {analyzing ? (
                  <><FiLoader className="spin" /> Analyzing...</>
                ) : (
                  <><FiCpu /> Analyze with AI</>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
