import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserList from './pages/UserList';
import PetList from './pages/PetList';
import ActivityList from './pages/ActivityList';
import PostList from './pages/PostList';
import LogList from './pages/LogList';
import { useAuthStore } from './store/auth';

// 路由拦截组件
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = useAuthStore((state) => state.token);
  return token ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UserList />} />
          <Route path="pets" element={<PetList />} />
          <Route path="activities" element={<ActivityList />} />
          <Route path="posts" element={<PostList />} />
          <Route path="logs" element={<LogList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
