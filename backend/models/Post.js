const mongoose = require('mongoose');

/**
 * Comment sub-document schema.
 */
const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    text: { type: String, required: true, maxlength: 500 },
  },
  { timestamps: true }
);

/**
 * Post schema — supports text, optional image, likes (user IDs), and comments.
 * Collection: posts
 */
const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    authorName: { type: String, required: true },
    authorAvatarColor: { type: String, default: '#1976d2' },
    // Post body — at least one of text or imageUrl is required (enforced in controller)
    text: { type: String, maxlength: 1000, default: '' },
    imageUrl: { type: String, default: '' },
    // likes stores user IDs for toggle logic
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);
