import { render, screen } from '@testing-library/react'
import { PostCard } from '../PostCard'
import { Post } from '@/types'

describe('PostCard', () => {
  const mockPost: Post = {
    id: 1,
    title: 'Test Post Title',
    body: 'This is a test post body that should be truncated when it gets too long. It should show only the first part and then add ellipsis. This text is intentionally long to test the truncation functionality properly.',
    userId: 1,
    user: {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      username: 'testuser'
    },
    comments: [
      { id: 1, postId: 1, name: 'Commenter 1', email: 'comment1@example.com', body: 'Great post!' },
      { id: 2, postId: 1, name: 'Commenter 2', email: 'comment2@example.com', body: 'Very informative!' }
    ]
  }

  it('renders post information correctly', () => {
    render(<PostCard post={mockPost} />)
    
    expect(screen.getByText('Test Post Title')).toBeInTheDocument()
    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('2 comments')).toBeInTheDocument()
    expect(screen.getByText('Read more')).toBeInTheDocument()
  })

  it('truncates long body text', () => {
    render(<PostCard post={mockPost} />)
    
    const bodyText = screen.getByText(/This is a test post body/).textContent
    expect(bodyText).toContain('...')
  })

  it('handles missing user data gracefully', () => {
    const postWithoutUser = { ...mockPost, user: undefined }
    render(<PostCard post={postWithoutUser} />)
    
    expect(screen.getByText('Unknown User')).toBeInTheDocument()
  })

  it('handles missing comments gracefully', () => {
    const postWithoutComments = { ...mockPost, comments: undefined }
    render(<PostCard post={postWithoutComments} />)
    
    expect(screen.getByText('0 comments')).toBeInTheDocument()
  })

  it('has correct link attributes', () => {
    render(<PostCard post={mockPost} />)
    
    const readMoreLink = screen.getByText('Read more').closest('a')
    expect(readMoreLink).toHaveAttribute('href', '/posts/1')
  })
})
