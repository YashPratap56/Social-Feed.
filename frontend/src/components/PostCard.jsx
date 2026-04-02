import { useState } from 'react';
import {
  Card, CardContent, CardMedia, CardActions, Box,
  Avatar, Typography, IconButton, Collapse, Divider, Chip, Tooltip
} from '@mui/material';
import {
  Favorite, FavoriteBorder, ChatBubbleOutline, Delete, ExpandMore
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import CommentSection from './CommentSection';
import api from '../api/axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Formats a relative timestamp string.
 */
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return days === 1 ? '1 day ago' : `${days} days ago`;
}

/**
 * PostCard — displays a single post with avatar, content, image, like/comment actions.
 * Mirrors the TaskPlanet social card style.
 */
export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();

  const [likes, setLikes] = useState(post.likes || []);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount ?? post.comments?.length ?? 0);
  const [showComments, setShowComments] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  // Check if current user already liked the post
  const liked = likes.some((id) => id?.toString() === user?._id?.toString());

  const initials = post.authorName
    ? post.authorName.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const isOwner = user?._id?.toString() === post.author?.toString();

  const handleLike = async () => {
    if (likeLoading) return;
    // Optimistic update
    if (liked) {
      setLikes((prev) => prev.filter((id) => id?.toString() !== user._id?.toString()));
    } else {
      setLikes((prev) => [...prev, user._id]);
    }
    setLikeLoading(true);
    try {
      await api.post(`/api/posts/${post._id}/like`);
    } catch {
      // Revert on error
      if (liked) setLikes((prev) => [...prev, user._id]);
      else setLikes((prev) => prev.filter((id) => id?.toString() !== user._id?.toString()));
    } finally {
      setLikeLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/api/posts/${post._id}`);
      onDelete(post._id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ pb: 0 }}>
        {/* Post header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
          <Avatar
            sx={{
              bgcolor: post.authorAvatarColor || '#1976d2',
              fontWeight: 700, mr: 1.5, width: 42, height: 42,
            }}
          >
            {initials}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2}>
              {post.authorName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {timeAgo(post.createdAt)}
            </Typography>
          </Box>

          {isOwner && (
            <Tooltip title="Delete post">
              <IconButton
                id={`delete-post-${post._id}`}
                onClick={handleDelete}
                size="small"
                sx={{ color: 'error.main' }}
              >
                <Delete fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Post text */}
        {post.text && (
          <Typography variant="body1" sx={{ mb: post.imageUrl ? 1.5 : 0, lineHeight: 1.6 }}>
            {post.text}
          </Typography>
        )}
      </CardContent>

      {/* Post image */}
      {post.imageUrl && (
        <CardMedia
          component="img"
          image={`${BASE_URL}${post.imageUrl}`}
          alt="Post image"
          sx={{ maxHeight: 420, objectFit: 'cover' }}
        />
      )}

      {/* Like & Comment count summary */}
      <CardContent sx={{ py: 0.5, pb: '4px !important' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {likes.length > 0 && (
              <Chip
                icon={<Favorite sx={{ fontSize: '14px !important', color: '#e91e63 !important' }} />}
                label={likes.length}
                size="small"
                variant="outlined"
                sx={{ borderColor: 'transparent', bgcolor: '#fce4ec' }}
              />
            )}
          </Box>
          {commentsCount > 0 && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ cursor: 'pointer' }}
              onClick={() => setShowComments((v) => !v)}
            >
              {commentsCount} comment{commentsCount !== 1 ? 's' : ''}
            </Typography>
          )}
        </Box>
      </CardContent>

      <Divider />

      {/* Action buttons */}
      <CardActions sx={{ px: 1, py: 0 }}>
        <IconButton
          id={`like-btn-${post._id}`}
          onClick={handleLike}
          color={liked ? 'error' : 'default'}
          disabled={likeLoading}
          sx={{ flex: 1, borderRadius: 2, gap: 0.5, py: 1 }}
        >
          {liked ? <Favorite fontSize="small" /> : <FavoriteBorder fontSize="small" />}
          <Typography variant="caption" fontWeight={600}>
            {liked ? 'Liked' : 'Like'}
          </Typography>
        </IconButton>

        <IconButton
          id={`comment-toggle-${post._id}`}
          onClick={() => setShowComments((v) => !v)}
          sx={{ flex: 1, borderRadius: 2, gap: 0.5, py: 1 }}
        >
          <ChatBubbleOutline fontSize="small" />
          <Typography variant="caption" fontWeight={600}>Comment</Typography>
        </IconButton>
      </CardActions>

      {/* Expandable comment section */}
      <Collapse in={showComments} timeout="auto" unmountOnExit>
        <CommentSection
          postId={post._id}
          initialComments={post.comments || []}
          onCommentAdded={(newCount) => setCommentsCount(newCount)}
        />
      </Collapse>
    </Card>
  );
}
