import { useState, useRef } from 'react';
import {
  Card, CardContent, TextField, Button, Box, Typography,
  Avatar, IconButton, Chip, CircularProgress, Alert
} from '@mui/material';
import {
  CameraAlt, SentimentSatisfied, Send, Close, Image
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * CreatePost — text area + optional image upload, inspired by TaskPlanet's "What's on your mind?"
 */
export default function CreatePost({ onPostCreated }) {
  const { user } = useAuth();
  const fileRef = useRef(null);

  const [text, setText] = useState('');
  const [image, setImage] = useState(null);   // File object
  const [preview, setPreview] = useState(''); // data URL for preview
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setPreview('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      return setError('Please add some text or an image');
    }
    setError('');
    setLoading(true);
    try {
      const formData = new FormData();
      if (text.trim()) formData.append('text', text.trim());
      if (image) formData.append('image', image);

      const { data } = await api.post('/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setText('');
      removeImage();
      onPostCreated(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          Create Post
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 1.5 }}>{error}</Alert>}

        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
          <Avatar sx={{ bgcolor: user?.avatarColor || '#1976d2', fontWeight: 700, mt: 0.5 }}>
            {initials}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <TextField
              id="create-post-text"
              multiline
              minRows={2}
              fullWidth
              placeholder="What's on your mind?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  bgcolor: '#f0f2f5',
                  '& fieldset': { border: 'none' },
                  '&:focus-within': { bgcolor: '#fff', '& fieldset': { border: '1.5px solid #1976d2' } },
                },
              }}
            />

            {/* Image preview */}
            {preview && (
              <Box sx={{ mt: 1.5, position: 'relative', display: 'inline-block' }}>
                <img
                  src={preview}
                  alt="preview"
                  style={{ maxWidth: '100%', maxHeight: 280, borderRadius: 8, display: 'block' }}
                />
                <IconButton
                  id="remove-image-btn"
                  onClick={removeImage}
                  size="small"
                  sx={{
                    position: 'absolute', top: 4, right: 4,
                    bgcolor: 'rgba(0,0,0,0.55)', color: '#fff',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.75)' },
                  }}
                >
                  <Close fontSize="small" />
                </IconButton>
              </Box>
            )}

            {/* Action row */}
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5, gap: 1 }}>
              <input
                type="file"
                accept="image/*"
                ref={fileRef}
                style={{ display: 'none' }}
                onChange={handleImageChange}
                id="image-upload-input"
              />
              <IconButton
                id="attach-image-btn"
                onClick={() => fileRef.current?.click()}
                color="primary"
                size="small"
              >
                <CameraAlt />
              </IconButton>
              <IconButton color="primary" size="small">
                <SentimentSatisfied />
              </IconButton>

              {image && (
                <Chip
                  icon={<Image fontSize="small" />}
                  label={image.name.substring(0, 20) + (image.name.length > 20 ? '…' : '')}
                  size="small"
                  onDelete={removeImage}
                  sx={{ maxWidth: 200 }}
                />
              )}

              <Box sx={{ flex: 1 }} />

              <Button
                id="post-submit-btn"
                variant="contained"
                onClick={handleSubmit}
                disabled={loading || (!text.trim() && !image)}
                startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <Send />}
                sx={{ borderRadius: 24, px: 3 }}
              >
                Post
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
