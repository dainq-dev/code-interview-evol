# BlogApp Demo Guide

This guide will walk you through testing all the implemented features of the BlogApp.

## 🚀 Getting Started

1. **Start the application**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Feature Testing Guide

### 1. Authentication System

#### User Registration
1. Click "Sign Up" in the header
2. Fill in the registration form:
   - **Name**: Your full name
   - **Email**: your.email@example.com
   - **Password**: password123
   - **Confirm Password**: password123
3. Click "Create account"
4. You should be redirected to the home page and see your name in the header

#### User Login
1. Click "Login" in the header
2. Use the demo credentials:
   - **Email**: demo@example.com
   - **Password**: password
3. Or use your registered account credentials
4. Click "Sign in"
5. You should see your name in the header and a "Logout" button

#### User Logout
1. Click "Logout" in the header
2. You should be logged out and see "Login" and "Sign Up" buttons again

### 2. Home Page Features

#### View Posts
1. On the home page, you should see a loading spinner initially
2. After a few seconds, posts should load and display in a grid
3. Each post shows:
   - Author name
   - Post title
   - Truncated post body
   - Comment count
   - "Read more" link

#### Search Functionality
1. In the search bar, type a word that appears in post titles or content
2. Press Enter or click the search icon
3. You should see filtered results
4. Clear the search to see all posts again

#### Sorting and Filtering
1. Click "Date" to sort posts by date
2. Click "Comments" to sort by comment count
3. Click "Filter" to see filter options
4. Try different filter options (Recent, Popular, All)

#### Pagination
1. Scroll down to see pagination controls
2. Click on different page numbers
3. Use "Previous" and "Next" buttons
4. Notice how the URL changes and posts reload

### 3. Post Details and Comments

#### View Post Details
1. Click on any post title or "Read more" link
2. You should be taken to the full post view
3. The post should display:
   - Full title and body
   - Author information
   - Comment count
   - Back button to return home

#### Add Comments (Authenticated Users Only)
1. **Make sure you're logged in**
2. Scroll down to the comment section
3. You should see "Leave a Comment" form
4. Type your comment in the textarea
5. Click "Post Comment"
6. Your comment should appear at the top of the comments list
7. You should see a success toast notification

#### View Comments
1. Scroll down to see existing comments
2. Each comment shows:
   - Commenter's name
   - Comment text
   - Timestamp

### 4. Responsive Design

#### Mobile Testing
1. Open browser developer tools
2. Toggle device toolbar (mobile view)
3. Test on different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)
4. Verify that:
   - Header collapses to hamburger menu
   - Post grid adjusts to single column
   - Search and filter controls stack properly
   - Touch interactions work smoothly

#### Desktop Testing
1. Test on full desktop view
2. Verify that:
   - Header shows full navigation
   - Post grid shows 3 columns
   - All controls are visible and accessible

### 5. Error Handling

#### Network Errors
1. Disconnect your internet connection
2. Try to load the page or search
3. You should see appropriate error messages
4. Reconnect and verify recovery

#### Invalid Routes
1. Try navigating to a non-existent post ID
2. You should see a "Post not found" error page
3. Use the "Go back home" button to return

### 6. Performance Features

#### React Query Caching
1. Navigate between pages
2. Return to previous pages
3. Notice that data loads instantly (cached)
4. Check browser network tab to see API calls

#### Optimistic Updates
1. Add a comment
2. Notice it appears immediately
3. Check that the comment count updates in real-time

## 🔧 Testing Commands

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

### Build for Production
```bash
npm run build
npm run start
```

## 📱 Demo Credentials

### Default Demo Account
- **Email**: demo@example.com
- **Password**: password

### Create Your Own Account
1. Use the registration form
2. Any valid email format will work
3. Password must be at least 6 characters

## 🎯 Key Features to Demonstrate

1. **Authentication Flow**: Register → Login → Logout
2. **Post Browsing**: View posts, search, filter, paginate
3. **Post Details**: Click through to full post view
4. **Commenting**: Add comments as authenticated user
5. **Responsive Design**: Test on different screen sizes
6. **Real-time Updates**: See comments appear immediately
7. **Error Handling**: Test with network issues
8. **Performance**: Notice fast loading and caching

## 🚨 Troubleshooting

### Common Issues

1. **Posts not loading**: Check internet connection and API status
2. **Authentication not working**: Clear browser storage and try again
3. **Comments not saving**: Ensure you're logged in
4. **Styling issues**: Check that Tailwind CSS is loading properly

### Development Tips

1. **Check browser console** for any JavaScript errors
2. **Use React DevTools** to inspect component state
3. **Check Network tab** to see API requests
4. **Use React Query DevTools** to inspect query state

## 🎉 Success Criteria

You've successfully tested the BlogApp when:

✅ Authentication works (register, login, logout)  
✅ Posts load and display correctly  
✅ Search and filtering work  
✅ Pagination functions properly  
✅ Post details are accessible  
✅ Comments can be added and viewed  
✅ Responsive design works on all screen sizes  
✅ All tests pass  
✅ No console errors  
✅ Smooth user experience throughout  

---

**Happy Testing! 🚀**
