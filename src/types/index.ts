export interface User {
  id: number
  name: string
  email: string
  username: string
}

export interface Post {
  id: number
  title: string
  body: string
  userId: number
  user?: User
  comments?: Comment[]
}

export interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
