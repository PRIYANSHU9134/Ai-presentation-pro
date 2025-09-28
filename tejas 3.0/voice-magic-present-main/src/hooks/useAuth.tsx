import { useState, useEffect, createContext, useContext } from 'react';

// Mock types to replace Supabase types
interface MockUser {
  id: string;
  email?: string;
  user_metadata?: any;
}

interface MockSession {
  user: MockUser;
  access_token: string;
}

type User = MockUser;
type Session = MockSession;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string) => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const checkExistingSession = () => {
      const savedSession = localStorage.getItem('mock-auth-session');
      if (savedSession) {
        try {
          const session = JSON.parse(savedSession) as MockSession;
          setSession(session);
          setUser(session.user);
        } catch (error) {
          console.error('Error parsing saved session:', error);
        }
      }
      setLoading(false);
    };

    checkExistingSession();
  }, []);

  const signOut = async () => {
    try {
      // Clean up mock auth state
      localStorage.removeItem('mock-auth-session');
      
      // Update state immediately
      setSession(null);
      setUser(null);
      
      // Redirect to home
      window.location.href = '/';
    } catch (error) {
      console.error('Error signing out:', error);
      // Even if signOut fails, clear local state and redirect
      setSession(null);
      setUser(null);
      window.location.href = '/';
    }
  };

  // Helper function to sign in a user (for the login page)
  const signIn = async (email: string, password: string) => {
    // Simple mock authentication - accept any email/password
    const mockUser: MockUser = {
      id: 'mock-user-' + Date.now(),
      email: email,
      user_metadata: { name: email.split('@')[0] }
    };

    const mockSession: MockSession = {
      user: mockUser,
      access_token: 'mock-token-' + Date.now()
    };

    // Save to localStorage
    localStorage.setItem('mock-auth-session', JSON.stringify(mockSession));

    // Update state
    setSession(mockSession);
    setUser(mockUser);

    return { user: mockUser, session: mockSession };
  };

  // Helper function to sign up a user (for the signup page)
  const signUp = async (email: string, password: string) => {
    // For simplicity, sign up works the same as sign in
    return signIn(email, password);
  };

  const value = {
    user,
    session,
    loading,
    signOut,
    signIn,
    signUp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};