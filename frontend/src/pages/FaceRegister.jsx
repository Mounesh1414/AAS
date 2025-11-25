import React, { useState } from 'react';
import '../styles/pages.css';

const FaceRegister = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select an image');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      // This is a placeholder - implement face registration endpoint
      setMessage('Face registered successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to register face');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Register Face</h1>
      {message && <div className="info-message">{message}</div>}

      <div className="face-register-form">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={loading}
        />
        <button onClick={handleUpload} disabled={loading} className="btn-primary">
          {loading ? 'Uploading...' : 'Upload Face'}
        </button>
      </div>
    </div>
  );
};

export default FaceRegister;
