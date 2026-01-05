import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Blogs from './pages/Blog/Blogs';
import Logs from './pages/Logs';

import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Profile';
import BlogDetails from './pages/Blog/BlogDetails';
import EditBlog from './pages/Blog/Edit';
import CreateBlog from './pages/Blog/Create';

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
            <ProtectedRoute adminOnly>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path='/users' element={
            <ProtectedRoute adminOnly>
              <Users />
            </ProtectedRoute>
          } />

          <Route path='/blogs' element={
            <ProtectedRoute adminOnly>
              <Blogs />
            </ProtectedRoute>
          } />
          <Route path='/logs' element={
            <ProtectedRoute adminOnly>
              <Logs />
            </ProtectedRoute>
          } />
          <Route path='/profile' element={
            <ProtectedRoute adminOnly>
              <Profile />
            </ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
