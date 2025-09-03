import Link from 'next/link'
import { Post } from '@/types'
import { formatDate, truncateText } from '@/lib/utils'
import { MessageCircle, User, Calendar, ArrowRight } from 'lucide-react'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group bg-white rounded-2xl shadow-lg h-full hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium text-gray-700">{post.user?.name || 'Unknown User'}</span>
          </div>
          <span className="text-gray-400">•</span>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>{formatDate(new Date())}</span>
          </div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
          <Link 
            href={`/posts/${post.id}`}
            className="hover:text-blue-600 transition-colors duration-200"
          >
            {post.title}
          </Link>
        </h2>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
          {truncateText(post.body, 150)}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <div className="flex items-center space-x-1 bg-blue-50 px-3 py-1.5 rounded-full">
              <MessageCircle className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-700">{post.comments?.length || 0} comments</span>
            </div>
          </div>
          
          <Link 
            href={`/posts/${post.id}`}
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-all duration-200 group-hover:translate-x-1"
          >
            <span>Read more</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </article>
  )
}
