import React, { useState } from 'react';
import axios from 'axios';
import '../css/Auth.css';

export default function ResetPasswordModal({ email, onClose }) {
  const [newPassword, setNewPassword] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/auth/reset-password', { email, newPassword });
      setSuccess('✅ Password changed successfully. Redirecting...');
      setError('');
      setTimeout(() => {
        onClose(); // أغلق المودال
        window.location.reload(); // أو توجه إلى صفحة معينة إذا حبيت
      }, 2000);
    } catch (err) {
      setError(err.response?.data || '❌ Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>🔐 Reset Password</h3>

        {success ? (
          <p style={{ color: 'green' }}>{success}</p>
        ) : (
          <form onSubmit={handleReset}>
            <label>New Password:</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Enter new password"
            />
            {error && <p className="error">{error}</p>}
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
              <button type="submit" disabled={loading}>
                {loading ? 'Saving...' : '💾 Save'}
              </button>
              <button type="button" onClick={onClose}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
