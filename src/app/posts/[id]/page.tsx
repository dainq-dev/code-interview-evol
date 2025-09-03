'use client'

import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { postsApi } from '@/lib/api'
import { Comment } from '@/types'
import { formatDate } from '@/lib/utils'
import { CommentForm } from '@/components/comments/CommentForm'
import { CommentList } from '@/components/comments/CommentList'
import { Button } from '@/components/ui/Button'
import { Loader2, AlertCircle, ArrowLeft, User, MessageCircle, Calendar, Share2, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function PostDetail() {
  const params = useParams()
  const postId = parseInt(params.id as string)
  const [comments, setComments] = useState<Comment[]>([])

  const {
    data: post,
    isLoading,
    error
  } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => postsApi.getPost(postId),
    enabled: !!postId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const handleCommentAdded = (newComment: Comment) => {
    setComments(prev => [newComment, ...prev])
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Post</h2>
          <p className="text-gray-600">Fetching amazing content for you...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Post not found</h1>
            <p className="text-gray-600 mb-6">The post you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link href="/">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go back home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link href="/">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center space-x-2 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl px-6 py-3 transition-all duration-200 hover:shadow-md"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to posts</span>
            </Button>
          </Link>
        </div>

        <article className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-10 mb-12">
          <header className="mb-8">
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-700">{post.user?.name || 'Unknown User'}</span>
              </div>
              <span className="text-gray-400">•</span>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{formatDate(new Date())}</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{post.comments?.length || 0} comments</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl px-4 py-2 transition-all duration-200 hover:shadow-md"
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 rounded-xl px-4 py-2 transition-all duration-200 hover:shadow-md"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-100">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                {post.body}
              </p>
            </div>
          </div>
        </article>

        <div className="space-y-8">
          <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
          <CommentList comments={comments.length > 0 ? comments : (post.comments || [])} />
        </div>
      </div>
    </div>
  )
}
