import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser?.token) {
          setUser(parsedUser);
          axios.defaults.headers.common['Authorization'] = `Bearer ${parsedUser.token}`;
        } else {
          localStorage.removeItem('user');
        }
      }
    } catch {
      localStorage.removeItem('user');
    }
    setLoading(false);
  }, []);

  const getErrorMessage = (error, fallback) => {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (!error.response) {
      return 'Unable to reach server. Please make sure the backend is running.';
    }
    return fallback;
  };

  const login = async (email, password) => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${baseUrl}/api/auth/login`, { email, password });
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Login failed'),
      };
    }
  };

  const register = async (name, email, password, dateOfBirth) => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${baseUrl}/api/auth/register`, { name, email, password, dateOfBirth });
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Registration failed'),
      };
    }
  };

  const resetPassword = async (email, dateOfBirth, newPassword) => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const { data } = await axios.post(`${baseUrl}/api/auth/reset-password`, {
        email,
        dateOfBirth: dateOfBirth || undefined,
        newPassword,
      });
      return { success: true, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: getErrorMessage(error, 'Failed to reset password'),
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, login, register, resetPassword, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
