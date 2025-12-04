
import  { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// --- Type Definitions ---

// Define the shape of a Post/Story object
interface Post {
  _id: string; // Example field
  title: string;
  content: string;
  // Add other post fields here
}

// Define the shape of the User object
interface User {
  _id: string;
  username: string;
  email: string;
  // Add other user fields here
}

// Define the shape of the Context's value
interface UserContextType {
  user: User | null;
  posts: Post[];
  loading: boolean;
  isAuth: boolean;
  login: (formData: any) => Promise<any>; // Use a more specific type if possible
  logout: () => void;
  register: (formData: any) => Promise<any>; // Use a more specific type if possible
  fetchUserDataAndStories: () => Promise<void>;
}

// Define the shape of the Provider props
interface UserProviderProps {
  children: ReactNode;
}

// Define the shape of login/register request bodies (example)
interface AuthFormData {
    email?: string;
    username?: string;
    password: string;
    // Add other relevant fields
}

// --- Constants ---

const API_URL = "https://aiapp-ewdt.onrender.com";

// --- Context and Initialization ---

// Create context with a default value that matches UserContextType
const UserContext = createContext<UserContextType | undefined>(undefined);

// Provider component
export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [courseData, setcorseData] = useState<string>(""); // Retained original state name and type
console.log(courseData)
  const navigate = useNavigate();

  // Unified data fetching function
  const fetchUserDataAndStories = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);

    if (token) {
      try {
        // Fetch user profile
        const userRes = await axios.get<{ user: User }>(`${API_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(userRes.data.user);
        setIsAuth(true);

        // Fetch stories/courses
        const storiesRes = await axios.get<{ courses: Post[], courseData: string }>(`${API_URL}/api/user/all`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(storiesRes.data.courses || []);
        setcorseData(storiesRes.data.courseData || "");
      } catch (error) {
        console.error("Authentication failed or data not found:", error);
        localStorage.removeItem("token");
        setUser(null);
        setIsAuth(false);
      }
    } else {
      setIsAuth(false);
    }
    setLoading(false);
  };

  // Call the fetch function on initial mount
  useEffect(() => {
    fetchUserDataAndStories();
  }, []);

  // Login API
  const login = async (formData: AuthFormData) => {
    try {
      const res = await axios.post<{ token: string }>(`${API_URL}/api/user/login`, formData);
      localStorage.setItem("token", res.data.token);
      
      await fetchUserDataAndStories(); 

      navigate("/dashboard");
      return res.data;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  // Register API
  const register = async (formData: AuthFormData) => {
    try {
      const res = await axios.post<{ token: string }>(`${API_URL}/api/user/reg`, formData);
      // NOTE: Original code commented out setting token after registration.
      // If the API returns a token and you want to log in immediately, uncomment the line below:
      // localStorage.setItem("token", res.data.token);

      // We call fetchUserDataAndStories() primarily to handle potential token setting (if uncommented)
      // and to ensure all states are reset if no token is present.
      await fetchUserDataAndStories(); 

      navigate("/login");
      return res.data;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setPosts([]);
    setIsAuth(false);
    navigate("/login");
  };

  const value: UserContextType = {
    user,
    posts,
    loading,
    isAuth,
    login,
    logout,
    register,
    fetchUserDataAndStories
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Custom hook for easy access
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};