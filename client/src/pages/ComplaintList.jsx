/**
 * Complaint List Page
 * Displays all complaints with filtering and search capabilities
 * Features: Category filter, Location search, Status badges
 * @module pages/ComplaintList
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { complaintsAPI } from '../services/api';
import { toast } from 'react-toastify';
import {
  FiSearch, FiFilter, FiEye, FiTrash2, FiPlus,
  FiMapPin, FiTag, FiClock, FiRefreshCw, FiFileText
} from 'react-icons/fi';

const CATEGORIES = [
  'All',
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Roads & Infrastructure',
  'Public Safety',
  'Noise Pollution',
  'Other'
];

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationSearch, setLocationSearch] = useState('');
  const [searchMode, setSearchMode] = useState(false);

  // Fetch complaints on mount and when filter changes
  useEffect(() => {
    if (!searchMode) {
      fetchComplaints();
    }
  }, [categoryFilter]);

  /**
   * Fetch all complaints with optional category filter
   */
  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const category = categoryFilter === 'All' ? '' : categoryFilter;
      const response = await complaintsAPI.getAll(category);
      setComplaints(response.data.data);
      setSearchMode(false);
    } catch (error) {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Search complaints by location
   */
  const handleLocationSearch = async (e) => {
    e.preventDefault();
    if (!locationSearch.trim()) {
      return fetchComplaints();
    }
    setLoading(true);
    try {
      const response = await complaintsAPI.search(locationSearch);
      setComplaints(response.data.data);
      setSearchMode(true);
      toast.info(`Found ${response.data.count} complaint(s) in "${locationSearch}"`);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete a complaint
   */
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await complaintsAPI.delete(id);
      setComplaints(complaints.filter((c) => c._id !== id));
      toast.success('Complaint removed successfully');
    } catch (error) {
      toast.error('Failed to delete complaint');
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
   * Get priority badge class
   */
  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'priority-critical';
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  return (
    <div className="list-page">
      <div className="list-header">
        <div>
          <h2>All Complaints</h2>
          <p>{complaints.length} complaint(s) found</p>
        </div>
        <Link to="/complaints/new" className="btn btn-primary">
          <FiPlus /> New Complaint
        </Link>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        {/* Category Filter */}
        <div className="filter-group">
          <FiFilter className="filter-icon" />
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setSearchMode(false);
              setLocationSearch('');
            }}
            className="filter-select"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Location Search */}
        <form onSubmit={handleLocationSearch} className="search-group">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by location..."
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="btn btn-sm">Search</button>
        </form>

        {searchMode && (
          <button onClick={fetchComplaints} className="btn btn-sm btn-outline">
            <FiRefreshCw /> Clear Search
          </button>
        )}
      </div>

      {/* Complaints Grid */}
      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading complaints...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="empty-state">
          <FiFileText className="empty-icon" style={{ fontSize: '3rem', opacity: 0.4 }} />
          <h3>No complaints found</h3>
          <p>Try adjusting your filters or submit a new complaint.</p>
          <Link to="/complaints/new" className="btn btn-primary">
            <FiPlus /> Register Complaint
          </Link>
        </div>
      ) : (
        <div className="complaints-grid">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="complaint-card">
              <div className="complaint-card-header">
                <h3>{complaint.title}</h3>
                <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>

              <p className="complaint-desc">{complaint.description.substring(0, 120)}...</p>

              <div className="complaint-meta">
                <span><FiTag /> {complaint.category}</span>
                <span><FiMapPin /> {complaint.location}</span>
                <span><FiClock /> {new Date(complaint.createdAt).toLocaleDateString()}</span>
              </div>

              {complaint.aiAnalysis?.priority && (
                <div className={`priority-badge ${getPriorityClass(complaint.aiAnalysis.priority)}`}>
                  Priority: {complaint.aiAnalysis.priority}
                </div>
              )}

              <div className="complaint-actions">
                <Link to={`/complaints/${complaint._id}`} className="btn btn-sm btn-outline">
                  <FiEye /> View Details
                </Link>
                <button
                  onClick={() => handleDelete(complaint._id)}
                  className="btn btn-sm btn-danger"
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


export default ComplaintList;
