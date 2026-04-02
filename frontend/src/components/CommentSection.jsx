import { useState } from 'react';
import {
  Box, TextField, Button, CircularProgress, Typography,
  Avatar, Divider, List, ListItem, ListItemAvatar, ListItemText
} from '@mui/material';
import { Send } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

/**
 * Formats a relative timestamp like "2 hours ago".
 */
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

/**
 * CommentSection — expandable list of comments + add-new-comment form.
 */
export default function CommentSection({ postId, initialComments, onCommentAdded }) {
  const { user } = useAuth();
  const [comments, setComments] = useState(initialComments || []);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/api/posts/${postId}/comment`, { text });
      setComments((prev) => [...prev, data.comment]);
      setText('');
      onCommentAdded(data.commentsCount);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ px: 2, pb: 1.5 }}>
      <Divider sx={{ mb: 1 }} />

      {/* Existing comments */}
      {comments.length > 0 && (
        <List dense disablePadding>
          {comments.map((c) => (
            <ListItem key={c._id} alignItems="flex-start" disableGutters sx={{ py: 0.5 }}>
              <ListItemAvatar sx={{ minWidth: 36 }}>
                <Avatar sx={{ width: 28, height: 28, fontSize: 12, fontWeight: 700, bgcolor: '#1976d2' }}>
                  {c.username ? c.username[0].toUpperCase() : '?'}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box sx={{ bgcolor: '#f0f2f5', borderRadius: 2, px: 1.5, py: 0.8, display: 'inline-block' }}>
                    <Typography variant="caption" fontWeight={700}>{c.username}</Typography>
                    <Typography variant="body2">{c.text}</Typography>
                  </Box>
                }
                secondary={
                  <Typography variant="caption" color="text.secondary" sx={{ pl: 0.5 }}>
                    {timeAgo(c.createdAt)}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      )}

      {/* Add comment input */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}
      >
        <Avatar sx={{ width: 28, height: 28, bgcolor: user?.avatarColor || '#1976d2', fontSize: 12, fontWeight: 700 }}>
          {initials}
        </Avatar>
        <TextField
          id={`comment-input-${postId}`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment…"
          size="small"
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 24,
              bgcolor: '#f0f2f5',
              '& fieldset': { border: 'none' },
              '&:focus-within': { bgcolor: '#fff', '& fieldset': { border: '1.5px solid #1976d2' } },
            },
          }}
        />
        <Button
          id={`comment-submit-${postId}`}
          type="submit"
          variant="contained"
          size="small"
          disabled={loading || !text.trim()}
          sx={{ borderRadius: 24, minWidth: 'unset', px: 1.5 }}
        >
          {loading ? <CircularProgress size={14} color="inherit" /> : <Send fontSize="small" />}
        </Button>
      </Box>
    </Box>
  );
}
