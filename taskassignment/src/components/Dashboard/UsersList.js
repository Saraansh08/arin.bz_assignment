import React, { useEffect, useState } from 'react';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:4000/api/users', {
          headers: {
            'Authorization': token ? `Bearer ${token}` : undefined,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data.users || data);
      } catch (err) {
        setError(err.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 4px 24px 0 rgba(37, 99, 235, 0.09)', maxWidth: 800, margin: '40px auto' }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Users</h2>
      {loading ? (
        <div>Loading users...</div>
      ) : error ? (
        <div style={{ color: '#ef4444', marginBottom: 16 }}>{error}</div>
      ) : users.length === 0 ? (
        <div>No users found.</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f3f4f6' }}>
              <th style={{ textAlign: 'left', padding: 10 }}>ID</th>
              <th style={{ textAlign: 'left', padding: 10 }}>Username</th>
              <th style={{ textAlign: 'left', padding: 10 }}>Email</th>
            
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: 10 }}>{user.id}</td>
                <td style={{ padding: 10 }}>{user.username || user.name}</td>
                <td style={{ padding: 10 }}>{user.email}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UsersList;
