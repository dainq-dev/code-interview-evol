'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { postsApi } from '@/lib/api'
import { Post } from '@/types'
import { PostCard } from '@/components/posts/PostCard'
import { SearchAndFilter } from '@/components/posts/SearchAndFilter'
import { Pagination } from '@/components/ui/Pagination'
import { Button } from '@/components/ui/Button'
import { Loader2, AlertCircle, BookOpen, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const {
    data: postsData,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['posts', currentPage],
    queryFn: () => postsApi.getPosts(currentPage, 10),
    staleTime: 5 * 60 * 1000,
  })

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchQuery('')
      setFilteredPosts([])
      setIsSearching(false)
      return
    }

    setSearchQuery(query)
    setIsSearching(true)

    try {
      const results = await postsApi.searchPosts(query)
      setFilteredPosts(results)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSort = (sortBy: string) => {
    console.log('Sorting by:', sortBy)
  }

  const handleFilter = (filterBy: string) => {
    console.log('Filtering by:', filterBy)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const displayPosts = searchQuery ? filteredPosts : postsData?.data || []
  const totalPages = searchQuery ? 1 : postsData?.totalPages || 1

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Something went wrong</h1>
            <p className="text-gray-600 mb-6">Failed to load posts. Please try again.</p>
            <Button 
              onClick={() => refetch()}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl mb-8 transform hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent mb-6">
            Welcome to BlogApp
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover amazing stories, share your thoughts, and connect with writers from around the world.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20">
              <Users className="w-6 h-6 text-blue-600" />
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">100+</div>
                <div className="text-sm text-gray-600">Active Writers</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-600">Articles</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/20">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Readers</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <SearchAndFilter
            onSearch={handleSearch}
            onSort={handleSort}
            onFilter={handleFilter}
          />
        </div>

        {isLoading && !isSearching && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-pulse">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <p className="text-lg text-gray-600 font-medium">Loading amazing stories...</p>
            </div>
          </div>
        )}

        {isSearching && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-pulse">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <p className="text-lg text-gray-600 font-medium">Searching for stories...</p>
            </div>
          </div>
        )}

        {!isLoading && !isSearching && displayPosts.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {displayPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <PostCard post={post} />
                </div>
              ))}
            </div>

            {!searchQuery && (
              <div className="flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}

        {!isLoading && !isSearching && displayPosts.length === 0 && searchQuery && (
          <div className="text-center py-20">
            <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto border border-gray-100">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No posts found</h3>
              <p className="text-gray-600 mb-6">
                No posts match your search for &ldquo;{searchQuery}&rdquo;
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setFilteredPosts([])
                }}
                className="w-full border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
              >
                Clear search
              </Button>
            </div>
          </div>
        )}

        {!isLoading && !isSearching && displayPosts.length === 0 && !searchQuery && (
          <div className="text-center py-20">
            <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto border border-gray-100">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No posts available</h3>
              <p className="text-gray-600 mb-6">Check back later for new content.</p>
              <Button
                onClick={() => refetch()}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Refresh
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
