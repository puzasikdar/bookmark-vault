import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // State variables (React's way of remembering data)
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // API URL (Django server)
  const API_URL = 'http://127.0.0.1:8000/api/bookmarks/';

  // Fetch bookmarks when page loads
  useEffect(() => {
    fetchBookmarks();
  }, []);

  // GET all bookmarks
  const fetchBookmarks = async () => {
    try {
      const response = await axios.get(API_URL);
      setBookmarks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
      setLoading(false);
    }
  };

  // POST (add) a new bookmark
  const addBookmark = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, {
        title,
        url,
        description,
      });
      setBookmarks([response.data, ...bookmarks]);
      setTitle('');
      setUrl('');
      setDescription('');
    } catch (error) {
      console.error('Error adding bookmark:', error);
      alert('Failed to add bookmark. Make sure Django is running!');
    }
  };

  // PUT (edit) a bookmark
  const updateBookmark = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${API_URL}${editingId}/`, {
        title,
        url,
        description,
      });
      setBookmarks(bookmarks.map(b => b.id === editingId ? response.data : b));
      setTitle('');
      setUrl('');
      setDescription('');
      setEditingId(null);
    } catch (error) {
      console.error('Error updating bookmark:', error);
      alert('Failed to update bookmark.');
    }
  };

  // DELETE a bookmark
  const deleteBookmark = async (id) => {
    if (!window.confirm('Are you sure you want to delete this bookmark?')) return;
    try {
      await axios.delete(`${API_URL}${id}/`);
      setBookmarks(bookmarks.filter(b => b.id !== id));
    } catch (error) {
      console.error('Error deleting bookmark:', error);
      alert('Failed to delete bookmark.');
    }
  };

  // Load bookmark into form for editing
  const startEditing = (bookmark) => {
    setEditingId(bookmark.id);
    setTitle(bookmark.title);
    setUrl(bookmark.url);
    setDescription(bookmark.description || '');
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setTitle('');
    setUrl('');
    setDescription('');
  };

  // Show loading message
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontFamily: 'Arial',
        fontSize: '20px'
      }}>
        Loading bookmarks... 📚
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px', 
      fontFamily: 'Arial' 
    }}>
      <h1 style={{ color: '#333', borderBottom: '3px solid #4CAF50', paddingBottom: '10px' }}>
        🔖 Bookmark Vault
      </h1>
      
      {/* Form to add/edit bookmarks */}
      <form onSubmit={editingId ? updateBookmark : addBookmark} style={{ 
        background: '#f5f5f5', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0 }}>
          {editingId ? '✏️ Edit Bookmark' : '📝 Add New Bookmark'}
        </h3>
        
        <input
          type="text"
          placeholder="Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ 
            width: '100%', 
            padding: '10px', 
            marginBottom: '10px', 
            boxSizing: 'border-box',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        
        <input
          type="url"
          placeholder="URL * (https://example.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ 
            width: '100%', 
            padding: '10px', 
            marginBottom: '10px', 
            boxSizing: 'border-box',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
          style={{ 
            width: '100%', 
            padding: '10px', 
            marginBottom: '10px', 
            boxSizing: 'border-box',
            borderRadius: '4px',
            border: '1px solid #ddd',
            resize: 'vertical'
          }}
        />
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{
            padding: '10px 20px',
            background: editingId ? '#ff9800' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            {editingId ? '✏️ Update Bookmark' : '➕ Add Bookmark'}
          </button>
          
          {editingId && (
            <button type="button" onClick={cancelEditing} style={{
              padding: '10px 20px',
              background: '#999',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              ❌ Cancel
            </button>
          )}
        </div>
      </form>

      {/* Display bookmarks */}
      <h2>Your Bookmarks ({bookmarks.length})</h2>
      
      {bookmarks.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center', padding: '40px', background: '#f9f9f9', borderRadius: '8px' }}>
          No bookmarks yet. Add one above! 📚
        </p>
      ) : (
        bookmarks.map((bookmark) => (
          <div key={bookmark.id} style={{
            border: '1px solid #ddd',
            padding: '15px',
            marginBottom: '10px',
            borderRadius: '8px',
            background: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: '0 0 5px 0' }}>
              <a href={bookmark.url} target="_blank" rel="noopener noreferrer" style={{ 
                color: '#0066cc', 
                textDecoration: 'none' 
              }}>
                {bookmark.title}
              </a>
            </h3>
            
            {bookmark.description && (
              <p style={{ margin: '5px 0', color: '#555' }}>{bookmark.description}</p>
            )}
            
            <p style={{ margin: '5px 0', fontSize: '12px', color: '#999' }}>
              Added: {new Date(bookmark.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button onClick={() => startEditing(bookmark)} style={{
                padding: '5px 15px',
                background: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                ✏️ Edit
              </button>
              <button onClick={() => deleteBookmark(bookmark.id)} style={{
                padding: '5px 15px',
                background: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;