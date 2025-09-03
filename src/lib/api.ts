import axios from 'axios'
import { Post, Comment, User, PaginatedResponse } from '@/types'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const postsApi = {
  async getPosts(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Post>> {
    const start = (page - 1) * limit
    
    const [postsResponse, totalResponse] = await Promise.all([
      api.get<Post[]>(`/posts?_start=${start}&_limit=${limit}`),
      api.get<Post[]>('/posts')
    ])
    
    const posts = postsResponse.data
    const total = totalResponse.data.length
    
    const postsWithUsers = await Promise.all(
      posts.map(async (post: Post) => {
        try {
          const userResponse = await api.get<User>(`/users/${post.userId}`)
          return { ...post, user: userResponse.data }
        } catch {
          return post
        }
      })
    )
    
    return {
      data: postsWithUsers,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  },

  async getPost(id: number): Promise<Post> {
    const [postResponse, userResponse, commentsResponse] = await Promise.all([
      api.get<Post>(`/posts/${id}`),
      api.get<User>(`/users/${id}`),
      api.get<Comment[]>(`/posts/${id}/comments`)
    ])
    
    return {
      ...postResponse.data,
      user: userResponse.data,
      comments: commentsResponse.data
    }
  },

  async searchPosts(query: string): Promise<Post[]> {
    const response = await api.get<Post[]>('/posts')
    const posts = response.data
    
    const filteredPosts = posts.filter((post: Post) => 
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.body.toLowerCase().includes(query.toLowerCase())
    )
    
    const postsWithUsers = await Promise.all(
      filteredPosts.map(async (post: Post) => {
        try {
          const userResponse = await api.get<User>(`/users/${post.userId}`)
          return { ...post, user: userResponse.data }
        } catch {
          return post
        }
      })
    )
    
    return postsWithUsers
  }
}

export const commentsApi = {
  async getComments(postId: number): Promise<Comment[]> {
    const response = await api.get<Comment[]>(`/posts/${postId}/comments`)
    return response.data
  },

  async addComment(postId: number, comment: Omit<Comment, 'id'>): Promise<Comment> {
    const newComment: Comment = {
      ...comment,
      id: Date.now(),
      postId
    }
    
    return newComment
  }
}

export const usersApi = {
  async getUsers(): Promise<User[]> {
    const response = await api.get<User[]>('/users')
    return response.data
  },

  async getUser(id: number): Promise<User> {
    const response = await api.get<User>(`/users/${id}`)
    return response.data
  }
}
