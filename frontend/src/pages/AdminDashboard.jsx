import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import '../styles/admin-dashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [activeTab, setActiveTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [editingGroup, setEditingGroup] = useState(null);

  // Fetch students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch('/api/user/all', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        setStudents(data.users || []);
      } catch (err) {
        showError('Failed to fetch students');
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  // Fetch groups
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/groups', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        setGroups(data.groups || []);
      } catch (err) {
        console.log('Groups not available yet');
      }
    };
    fetchGroups();
  }, []);

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) {
      showError('Group name is required');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/groups', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: newGroupName,
          description: `Group created on ${new Date().toLocaleDateString()}`,
          memberIds: selectedStudents
        })
      });

      if (response.ok) {
        const data = await response.json();
        setGroups([...groups, data.group]);
        setNewGroupName('');
        setSelectedStudents([]);
        showSuccess('Group created successfully!');
      } else {
        showError('Failed to create group');
      }
    } catch (err) {
      showError('Error creating group');
    }
  };

  const handleAddStudentToGroup = async (groupId, studentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/groups/${groupId}/members`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userId: studentId })
      });

      if (response.ok) {
        // Update local group
        const updatedGroups = groups.map(g => 
          g._id === groupId 
            ? { ...g, members: [...(g.members || []), studentId] }
            : g
        );
        setGroups(updatedGroups);
        showSuccess('Student added to group!');
      }
    } catch (err) {
      showError('Failed to add student to group');
    }
  };

  const handleRemoveStudentFromGroup = async (groupId, studentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/groups/${groupId}/members/${studentId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const updatedGroups = groups.map(g =>
          g._id === groupId
            ? { ...g, members: g.members.filter(m => m !== studentId) }
            : g
        );
        setGroups(updatedGroups);
        showSuccess('Student removed from group');
      }
    } catch (err) {
      showError('Failed to remove student');
    }
  };

  const handleDeleteGroup = async (groupId) => {
    if (!window.confirm('Are you sure you want to delete this group?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/groups/${groupId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setGroups(groups.filter(g => g._id !== groupId));
        showSuccess('Group deleted successfully');
      }
    } catch (err) {
      showError('Failed to delete group');
    }
  };

  const toggleStudentSelection = (studentId) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  if (!user?.role || user.role.toLowerCase() !== 'admin') {
    return (
      <div className="admin-only-message">
        <div className="message-card">
          <h2>🔒 Admin Only</h2>
          <p>This page is only accessible to administrators</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      {/* Header */}
      <div className="admin-header">
        <h1>👨‍💼 Admin Dashboard</h1>
        <p className="admin-subtitle">Manage students and create groups</p>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          👥 Students ({students.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          👨‍👩‍👧‍👦 Groups ({groups.length})
        </button>
      </div>

      {/* Students Tab */}
      {activeTab === 'students' && (
        <div className="admin-content">
          <div className="content-card">
            <h2>📋 Student List</h2>
            {loading ? (
              <div className="loading">Loading students...</div>
            ) : students.length === 0 ? (
              <div className="empty-state">
                <p>No students found</p>
              </div>
            ) : (
              <div className="students-grid">
                {students.map(student => (
                  <div key={student._id} className="student-card">
                    <div className="student-avatar">
                      {student.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="student-info">
                      <h3>{student.name}</h3>
                      <p className="student-email">{student.email}</p>
                      <p className="student-department">
                        {student.department?.name || 'No Department'}
                      </p>
                      <span className={`student-role ${student.role?.toLowerCase()}`}>
                        {student.role}
                      </span>
                    </div>
                    <div className="student-meta">
                      <p className="join-date">
                        Joined: {new Date(student.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Groups Tab */}
      {activeTab === 'groups' && (
        <div className="admin-content">
          {/* Create Group Section */}
          <div className="content-card create-group-card">
            <h2>➕ Create New Group</h2>
            <div className="group-form">
              <div className="form-group">
                <label>Group Name</label>
                <input
                  type="text"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  placeholder="Enter group name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Select Students to Add</label>
                <div className="students-selector">
                  {students.length === 0 ? (
                    <p>No students available</p>
                  ) : (
                    students.map(student => (
                      <label key={student._id} className="student-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student._id)}
                          onChange={() => toggleStudentSelection(student._id)}
                        />
                        <span>{student.name} ({student.email})</span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              <button
                onClick={handleCreateGroup}
                className="btn-create-group"
              >
                Create Group
              </button>
            </div>
          </div>

          {/* Groups List */}
          <div className="content-card">
            <h2>📌 Existing Groups</h2>
            {groups.length === 0 ? (
              <div className="empty-state">
                <p>No groups created yet</p>
              </div>
            ) : (
              <div className="groups-list">
                {groups.map(group => (
                  <div key={group._id} className="group-card">
                    <div className="group-header">
                      <h3>{group.name}</h3>
                      <button
                        onClick={() => handleDeleteGroup(group._id)}
                        className="btn-delete-group"
                        title="Delete group"
                      >
                        🗑️
                      </button>
                    </div>

                    <div className="group-info">
                      <p className="member-count">
                        👥 {group.members?.length || 0} Members
                      </p>
                    </div>

                    {/* Group Members */}
                    {group.members && group.members.length > 0 && (
                      <div className="group-members">
                        <p className="members-label">Members:</p>
                        <div className="members-list">
                          {group.members.map(memberId => {
                            const student = students.find(s => s._id === memberId);
                            return student ? (
                              <div key={memberId} className="member-item">
                                <span>{student.name}</span>
                                <button
                                  onClick={() =>
                                    handleRemoveStudentFromGroup(group._id, memberId)
                                  }
                                  className="btn-remove-member"
                                >
                                  ✕
                                </button>
                              </div>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}

                    {/* Add More Students */}
                    <div className="add-members-section">
                      <p className="add-label">Add More Students:</p>
                      <div className="add-members-dropdown">
                        {students
                          .filter(s => !group.members?.includes(s._id))
                          .map(student => (
                            <button
                              key={student._id}
                              onClick={() =>
                                handleAddStudentToGroup(group._id, student._id)
                              }
                              className="btn-add-member"
                            >
                              + {student.name}
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
