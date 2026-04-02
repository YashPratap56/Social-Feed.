import { Box, Chip, Stack } from '@mui/material';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import SortIcon from '@mui/icons-material/Sort';

const FILTERS = [
  { label: 'All Posts', value: 'recent', icon: <SortIcon fontSize="small" /> },
  { label: 'Most Liked', value: 'likes', icon: <FavoriteIcon fontSize="small" /> },
  { label: 'Most Commented', value: 'comments', icon: <ChatBubbleOutlineIcon fontSize="small" /> },
  { label: 'Trending', value: 'trending', icon: <WhatshotIcon fontSize="small" /> },
];

/**
 * FilterTabs — horizontal scrollable chip row, similar to TaskPlanet feed filters.
 */
export default function FilterTabs({ active, onChange }) {
  return (
    <Box sx={{ overflowX: 'auto', pb: 0.5 }}>
      <Stack direction="row" spacing={1} sx={{ minWidth: 'max-content' }}>
        {FILTERS.map((f) => (
          <Chip
            key={f.value}
            id={`filter-${f.value}`}
            label={f.label}
            icon={f.icon}
            onClick={() => onChange(f.value === 'trending' ? 'likes' : f.value)}
            clickable
            variant={active === f.value || (f.value === 'trending' && active === 'likes') ? 'filled' : 'outlined'}
            color={active === f.value || (f.value === 'trending' && active === 'likes') ? 'primary' : 'default'}
            sx={{
              fontWeight: 600,
              px: 0.5,
              '&.MuiChip-filled': {
                background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                color: '#fff',
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}
