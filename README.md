# BlogApp - Feature-Rich Blog Application

A modern, feature-rich web application built with Next.js and React.js that interacts with the JSONPlaceholder API. This application demonstrates advanced React patterns, authentication, real-time features, and comprehensive testing.

## 🚀 Features

### ✅ Authentication System
- **User Registration**: Create new accounts with name, email, and password
- **User Login**: Secure authentication with email/password
- **User Logout**: Secure session termination
- **Protected Routes**: Only authenticated users can view post details and comment

### ✅ Commenting System
- **Add Comments**: Authenticated users can leave comments on posts
- **Comment Display**: Real-time comment list with user information
- **Comment Management**: Comments are associated with specific posts

### ✅ Search and Filter
- **Search Functionality**: Search posts by title or content
- **Sorting Options**: Sort posts by date or number of comments
- **Filter Options**: Filter posts by different criteria (recent, popular, all)

### ✅ Pagination
- **Smart Pagination**: Efficient post loading with configurable page sizes
- **Navigation Controls**: Previous/Next buttons with page numbers
- **Performance Optimized**: Only loads necessary data per page

### ✅ Responsive Design
- **Mobile First**: Optimized for all device sizes
- **Modern UI**: Clean, intuitive interface using Tailwind CSS
- **Accessibility**: Proper ARIA labels and keyboard navigation

### ✅ Testing
- **Unit Tests**: Comprehensive testing for components and utilities
- **Jest Configuration**: Full testing setup with React Testing Library
- **Test Coverage**: High test coverage for critical functionality

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: React Context + React Query
- **Testing**: Jest, React Testing Library
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **HTTP Client**: Axios

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pet-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run tests with coverage
```bash
npm run test:coverage
```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── login/             # Authentication pages
│   ├── register/
│   └── posts/[id]/        # Dynamic post routes
├── components/             # Reusable components
│   ├── ui/                # Base UI components
│   ├── auth/              # Authentication components
│   ├── posts/             # Post-related components
│   └── comments/          # Comment components
├── contexts/               # React contexts
├── providers/              # App providers
├── lib/                    # Utility functions and API
└── types/                  # TypeScript type definitions
```

## 🔐 Authentication

### Demo Credentials
- **Email**: `demo@example.com`
- **Password**: `password`

### Features
- Local storage-based session management
- Form validation with error handling
- Secure password requirements
- User-friendly error messages

## 📱 API Integration

The application integrates with [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API:

- **Posts**: Fetch, search, and paginate blog posts
- **Users**: Get user information for posts
- **Comments**: Retrieve and add comments to posts

## 🎨 UI Components

### Core Components
- **Button**: Multiple variants (default, outline, ghost, destructive)
- **Input**: Form inputs with validation and error states
- **PostCard**: Responsive post preview cards
- **Pagination**: Smart pagination with navigation

### Layout Components
- **Header**: Navigation with authentication status
- **SearchAndFilter**: Advanced search and filtering interface
- **CommentForm**: User-friendly comment submission
- **CommentList**: Organized comment display

## 🚀 Performance Features

- **React Query**: Efficient data fetching and caching
- **Lazy Loading**: Optimized component loading
- **Image Optimization**: Next.js built-in image optimization
- **Code Splitting**: Automatic route-based code splitting

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoint System**: Responsive grid layouts
- **Touch Friendly**: Mobile-optimized interactions
- **Progressive Enhancement**: Works on all device sizes

## 🧪 Testing Strategy

### Test Coverage
- **Component Tests**: UI component behavior and rendering
- **Utility Tests**: Helper function functionality
- **Integration Tests**: Component interaction testing
- **Accessibility Tests**: Screen reader and keyboard navigation

### Testing Tools
- **Jest**: Test runner and assertion library
- **React Testing Library**: Component testing utilities
- **User Event**: User interaction simulation
- **Mocking**: API and external dependency mocking

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

### Code Quality
- **ESLint**: Code linting and formatting
- **TypeScript**: Type safety and IntelliSense
- **Prettier**: Code formatting (if configured)
- **Husky**: Git hooks for code quality (if configured)

## 🌟 Key Features Implementation

### 1. Authentication Flow
```typescript
// Context-based authentication
const { user, login, logout } = useAuth()

// Protected routes
{user ? <ProtectedComponent /> : <LoginPrompt />}
```

### 2. Real-time Search
```typescript
// Debounced search with API integration
const handleSearch = async (query: string) => {
  const results = await postsApi.searchPosts(query)
  setFilteredPosts(results)
}
```

### 3. Pagination
```typescript
// Efficient pagination with React Query
const { data: postsData } = useQuery({
  queryKey: ['posts', currentPage],
  queryFn: () => postsApi.getPosts(currentPage, 10)
})
```

### 4. Comment System
```typescript
// Real-time comment updates
const handleCommentAdded = (newComment: Comment) => {
  setComments(prev => [newComment, ...prev])
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run start
```

### Environment Variables
Create a `.env.local` file for local development:
```env
NEXT_PUBLIC_API_URL=https://jsonplaceholder.typicode.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - Fake API for testing
- [React Query](https://tanstack.com/query) - Data fetching library
- [Lucide React](https://lucide.dev/) - Beautiful icons

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Note**: This is a demonstration application. In production, implement proper security measures, error handling, and data validation.
