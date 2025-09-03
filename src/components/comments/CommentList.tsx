import { Comment } from '@/types'
import { formatDate } from '@/lib/utils'
import { User, MessageCircle, Heart, Reply } from 'lucide-react'

interface CommentListProps {
  comments: Comment[]
}

export function CommentList({ comments }: CommentListProps) {
  if (!comments || comments.length === 0) {
    return (
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-12 text-center border border-gray-100">
        <div className="w-20 h-20 bg-gradient-to-r from-gray-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">No comments yet</h3>
        <p className="text-gray-600 mb-6">Be the first to share your thoughts and start the conversation!</p>
        <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
          <MessageCircle className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">Join the discussion</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">
          Comments ({comments.length})
        </h3>
      </div>
      
      <div className="space-y-6">
        {comments.map((comment, index) => (
          <div 
            key={comment.id} 
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <h4 className="text-base font-semibold text-gray-900">
                      {comment.name}
                    </h4>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-500 font-medium">
                      {formatDate(new Date())}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 text-gray-400 hover:text-red-500 transition-colors duration-200 p-2 rounded-lg hover:bg-red-50">
                      <Heart className="w-4 h-4" />
                      <span className="text-xs">Like</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-400 hover:text-blue-500 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50">
                      <Reply className="w-4 h-4" />
                      <span className="text-xs">Reply</span>
                    </button>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-100">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {comment.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
