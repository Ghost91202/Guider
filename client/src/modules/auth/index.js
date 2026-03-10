// Auth Module Index
// Centralized exports for auth module

export { default as LoginPage } from './pages/LoginPage';
export { default as RegisterPage } from './pages/RegisterPage';
export { default as ProfileSetupPage } from './pages/ProfileSetupPage';
export { default as UnauthorizedPage } from './pages/UnauthorizedPage';

export { default as ProtectedRoute } from './components/ProtectedRoute';
export { default as RequireAuth } from './components/RequireAuth';
export { default as LoginForm } from './components/LoginForm';
export { default as RegisterForm } from './components/RegisterForm';

export { useAuth } from './hooks/useAuth';
export * as authService from './services/authService';
