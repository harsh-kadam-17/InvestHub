import { X, ThumbsUp, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export interface Post {
  id: string;
  advisorId: string;
  advisorName: string;
  advisorImage: string;
  timestamp: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
}

export function PostModal({ isOpen, onClose, post }: PostModalProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [likes, setLikes] = useState(post.likes);

  if (!isOpen) return null;

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
      toast.success('Like removed');
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
      toast.success('Post liked!');
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Post removed from saved' : 'Post saved!');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast.success('Link copied to clipboard!');
  };

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-[100001] p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-slate-800/90 hover:bg-slate-700 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>

          {/* Post Content */}
          <div className="p-6">
            {/* Author Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-700">
                <img 
                  src={post.advisorImage} 
                  alt={post.advisorName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-white">{post.advisorName}</h3>
                <p className="text-sm text-slate-400">{post.timestamp}</p>
              </div>
            </div>

            {/* Post Text */}
            <div className="mb-4">
              <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="mb-4 rounded-xl overflow-hidden border border-slate-700">
                <img 
                  src={post.image} 
                  alt="Post content"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {/* Engagement Stats */}
            <div className="flex items-center gap-4 py-3 border-y border-slate-800 mb-3">
              <span className="text-sm text-slate-400">
                {likes} {likes === 1 ? 'like' : 'likes'}
              </span>
              <span className="text-sm text-slate-400">
                {post.comments} {post.comments === 1 ? 'comment' : 'comments'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={handleLike}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  isLiked
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm">Like</span>
              </button>

              <button
                onClick={() => toast.info('Comments feature coming soon')}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">Comment</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg font-medium transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm">Share</span>
              </button>

              <button
                onClick={handleSave}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                  isSaved
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                <span className="text-sm">Save</span>
              </button>
            </div>

            {/* Comments Section */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-4">Comments</h4>
              <div className="space-y-4">
                {post.comments > 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 text-sm">Comments feature coming soon</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MessageCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 text-sm">No comments yet</p>
                    <p className="text-slate-500 text-xs mt-1">Be the first to comment!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
