import { useState, useEffect, useCallback } from 'react';
import {
  Box, Container, Typography, CircularProgress, Alert,
  Button, Divider
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import Navbar from '../components/Navbar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import FilterTabs from '../components/FilterTabs';
import api from '../api/axios';

/**
 * FeedPage — main page showing the public post feed with filtering and pagination.
 */
export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');

  /**
   * Fetch posts from the API. Replaces existing posts if page=1 (filter change).
   */
  const fetchPosts = useCallback(async (sortParam, pageParam, append = false) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/api/posts', {
        params: { sort: sortParam, page: pageParam },
      });
      if (append) {
        setPosts((prev) => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial load and re-fetch when sort changes
  useEffect(() => {
    setPage(1);
    fetchPosts(sort, 1, false);
  }, [sort, fetchPosts]);

  const handleSortChange = (newSort) => setSort(newSort);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(sort, nextPage, true);
  };

  /**
   * Prepend newly created post to the top of the feed.
   */
  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  /**
   * Remove deleted post from local state.
   */
  const handlePostDeleted = (deletedId) => {
    setPosts((prev) => prev.filter((p) => p._id !== deletedId));
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar />

      <Container maxWidth="sm" sx={{ pt: 3, pb: 6 }}>
        {/* Create Post */}
        <CreatePost onPostCreated={handlePostCreated} />

        {/* Filter tabs */}
        <Box sx={{ mb: 2 }}>
          <FilterTabs active={sort} onChange={handleSortChange} />
        </Box>

        {/* Feed */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert
            severity="error"
            action={
              <Button
                size="small"
                startIcon={<Refresh />}
                onClick={() => fetchPosts(sort, 1, false)}
              >
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        ) : posts.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No posts yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Be the first to share something!
            </Typography>
          </Box>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onDelete={handlePostDeleted}
              />
            ))}

            {/* Load more */}
            {page < totalPages && (
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                  id="load-more-btn"
                  variant="outlined"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  startIcon={loadingMore ? <CircularProgress size={16} /> : <Refresh />}
                  sx={{ borderRadius: 24 }}
                >
                  {loadingMore ? 'Loading…' : 'Load More'}
                </Button>
              </Box>
            )}

            {page >= totalPages && posts.length > 0 && (
              <Divider sx={{ mt: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  You're all caught up 🎉
                </Typography>
              </Divider>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
