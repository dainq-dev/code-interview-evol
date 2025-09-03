'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '../ui/Button'
import { toast } from 'react-hot-toast'
import { commentsApi } from '@/lib/api'
import { Comment } from '@/types'
import { MessageCircle, Send, User } from 'lucide-react'

interface CommentFormProps {
  postId: number
  onCommentAdded: (comment: Comment) => void
}

export function CommentForm({ postId, onCommentAdded }: CommentFormProps) {
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center border border-blue-100">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Join the Conversation</h3>
        <p className="text-gray-600 mb-4">
          Please <a href="/login" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors duration-200">login</a> to leave a comment and engage with the community.
        </p>
        <a 
          href="/login"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
        >
          <User className="w-4 h-4" />
          <span>Sign In</span>
        </a>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!comment.trim()) {
      toast.error('Please enter a comment')
      return
    }

    setIsSubmitting(true)

    try {
      const newComment = await commentsApi.addComment(postId, {
        postId,
        name: user.name,
        email: user.email,
        body: comment.trim()
      })

      onCommentAdded(newComment)
      setComment('')
      toast.success('Comment added successfully!')
    } catch {
      toast.error('Failed to add comment')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Leave a Comment</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="comment" className="block text-sm font-semibold text-gray-700 mb-3">
            Comment as <span className="text-blue-600">{user.name}</span>
          </label>
          <textarea
            id="comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts on this post..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 resize-none transition-all duration-200 hover:border-gray-300 text-base"
            required
          />
        </div>
        
        <Button
          type="submit"
          disabled={isSubmitting || !comment.trim()}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Posting...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Send className="w-4 h-4" />
              <span>Post Comment</span>
            </div>
          )}
        </Button>
      </form>
    </div>
  )
}
