'use client'

import { useState } from 'react'
import { Search, Filter, SortAsc, SortDesc, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

interface SearchAndFilterProps {
  onSearch: (query: string) => void
  onSort: (sortBy: string) => void
  onFilter: (filterBy: string) => void
}

export function SearchAndFilter({ onSearch, onSort, onFilter }: SearchAndFilterProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleSort = (sortBy: string) => {
    onSort(sortBy)
  }

  const handleFilter = (filterBy: string) => {
    onFilter(filterBy)
    setIsFilterOpen(false)
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8">
      <div className="mb-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl mb-4">
            <Search className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Discover Stories</h3>
          <p className="text-gray-600">Search through thousands of amazing articles</p>
        </div>
        
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search posts by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-16 pr-6 py-4 text-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 rounded-2xl transition-all duration-200 hover:border-gray-300"
            />
            <div className="absolute inset-y-0 right-0 pr-6 flex items-center">
              <Button
                type="submit"
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Search
              </Button>
            </div>
          </div>
        </form>
      </div>

      <div className="border-t border-gray-100 pt-8">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">Sort by:</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSort('date')}
              className="flex items-center space-x-2 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl px-4 py-2 transition-all duration-200 hover:shadow-md"
            >
              <SortAsc className="w-4 h-4" />
              <span>Date</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSort('comments')}
              className="flex items-center space-x-2 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl px-4 py-2 transition-all duration-200 hover:shadow-md"
            >
              <SortDesc className="w-4 h-4" />
              <span>Comments</span>
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center space-x-2 border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 rounded-xl px-4 py-2 transition-all duration-200 hover:shadow-md"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
            <Sparkles className="w-4 h-4 text-green-500" />
          </Button>
        </div>

        {isFilterOpen && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Filter by Category</h4>
              <p className="text-sm text-gray-600">Choose what type of content you want to see</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFilter('all')}
                className="border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 rounded-xl px-6 py-2 transition-all duration-200 hover:shadow-md"
              >
                All Posts
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFilter('recent')}
                className="border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 rounded-xl px-6 py-2 transition-all duration-200 hover:shadow-md"
              >
                Recent
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFilter('popular')}
                className="border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 rounded-xl px-6 py-2 transition-all duration-200 hover:shadow-md"
              >
                Popular
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
