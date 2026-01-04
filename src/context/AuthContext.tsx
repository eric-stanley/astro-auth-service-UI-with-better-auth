import React, { createContext, useContext, useEffect, useState } from 'react';
import { gql, useMutation, useQuery } from '@apollo/client';
import { client } from '../lib/apollo';
import { type User, type Role, type Permission, hasRole, hasPermission } from '../lib/rbac';
import { setAccessToken, getAccessToken } from '../lib/auth-token';

const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      roles
      permissions
    }
  }
`;

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(loginInput: { email: $email, password: $password }) {
      accessToken
      user {
        id
        email
        roles
        permissions
      }
    }
  }
`;

const REGISTER_MUTATION = gql`
  mutation Register($email: String!, $password: String!) {
    register(registerInput: { email: $email, password: $password }) {
      accessToken
      user {
        id
        email
        roles
        permissions
      }
    }
  }
`;

const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  loginWithSocial: (provider: string) => void;
  checkRole: (role: Role) => boolean;
  checkPermission: (permission: Permission) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // On mount, if we have a token (or not), we try to fetch ME.
  // If we don't have an access token, useQuery might fail unless we try to refresh first.
  // Actually, our Apollo Link logic handles refresh on 401. 
  // So we can just try to run ME_QUERY.
  const { data, loading, error, refetch } = useQuery(ME_QUERY, {
    // We want to skip if we definitely know we are logged out? 
    // Maybe not, we might have a refresh cookie.
    errorPolicy: 'all',
  });

  const [loginMutation] = useMutation(LOGIN_MUTATION);
  const [registerMutation] = useMutation(REGISTER_MUTATION);
  const [logoutMutation] = useMutation(LOGOUT_MUTATION);

  useEffect(() => {
    if (data?.me) {
      setUser(data.me);
    } else if (error) {
      setUser(null);
    }
  }, [data, error]);

  const login = async (input: any) => {
    const res = await loginMutation({ variables: input });
    if (res.data?.login) {
      const { accessToken, user } = res.data.login;
      setAccessToken(accessToken);
      setUser(user);
    }
  };

  const register = async (input: any) => {
    const res = await registerMutation({ variables: input });
    if (res.data?.register) {
      const { accessToken, user } = res.data.register;
      setAccessToken(accessToken);
      setUser(user);
    }
  };

  const logout = async () => {
    try {
      await logoutMutation();
    } catch (e) {
      // ignore error on logout
    }
    setAccessToken(null);
    setUser(null);
    client.clearStore();
  };

  const loginWithSocial = (provider: string) => {
    // Redirect to backend social auth endpoint
    // Assuming backend is at VITE_GRAPHQL_ENDPOINT base
    // We need the base URL, not the graphql/ endpoint.
    // Let's assume /auth/{provider} relative to the API domain.
    const apiUrl = import.meta.env.PUBLIC_GRAPHQL_ENDPOINT?.replace('/graphql', '') || 'http://localhost:3000';
    window.location.href = `${apiUrl}/auth/${provider}`;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading: loading,
    login,
    register,
    logout,
    loginWithSocial,
    checkRole: (role: Role) => hasRole(user, role),
    checkPermission: (permission: Permission) => hasPermission(user, permission),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
