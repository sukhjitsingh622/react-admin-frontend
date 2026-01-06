import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'

import Login from './pages/user/Login';
import Register from './pages/user/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/user/List';
import Blogs from './pages/blog/Blogs';
import Logs from './pages/Logs';

import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/user/Profile';
import BlogDetails from './pages/blog/BlogDetails';
import EditBlog from './pages/blog/Edit';
import CreateBlog from './pages/blog/Create';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          <Route path="/blogs/create" element={<CreateBlog />} />
          <Route path="/blogs/edit/:id" element={<EditBlog />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />

          <Route path='/dashboard' element={
            // <ProtectedRoute adminOnly>
            <Dashboard />
            // </ProtectedRoute>
          } />
          <Route path='/users' element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          } />

          <Route path='/blogs' element={
            <Blogs />
          } />
          <Route path='/logs' element={
            <ProtectedRoute adminOnly>
              <Logs />
            </ProtectedRoute>
          } />
          <Route path='/profile' element={
            <Profile />
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
