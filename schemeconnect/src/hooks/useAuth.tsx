'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';
import { Profile, StudentProfile } from '@/types/database';

interface AuthContextType {
  user: Profile | null;
  studentProfile: StudentProfile | null;
  isLoading: boolean;
  isAdmin: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signupWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateStudentProfile: (profile: Partial<StudentProfile>) => void;
}

const DEMO_STUDENT_PROFILE: StudentProfile = {
  user_id: 'demo-user-123',
  name: 'Pranesh Balaji',
  education_level: 'Undergraduate (UG)',
  district: 'Chennai',
  income_range: '1 - 2.5 Lakhs',
  community: 'BC',
  gender: 'Male',
  first_gen: true,
  disability: false,
  government_school: true,
  institution_type: 'Government',
  preferred_language: 'en'
};

const DEMO_USER_PROFILE: Profile = {
  id: 'demo-user-123',
  email: 'student@schemeconnect.tn.gov.in',
  display_name: 'Pranesh Balaji',
  avatar_url: null,
  role: 'admin',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  studentProfile: null,
  isLoading: false,
  isAdmin: false,
  loginWithGoogle: async () => {},
  loginWithEmail: async () => {},
  signupWithEmail: async () => {},
  logout: async () => {},
  updateStudentProfile: () => {}
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(DEMO_USER_PROFILE);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(DEMO_STUDENT_PROFILE);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('schemeconnect_profile');
      if (stored) {
        try {
          setStudentProfile(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const loginWithGoogle = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(DEMO_USER_PROFILE);
      setStudentProfile(DEMO_STUDENT_PROFILE);
      setIsLoading(false);
    }, 600);
  };

  const loginWithEmail = async (email: string, _pass: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setUser({ ...DEMO_USER_PROFILE, email });
      setStudentProfile(DEMO_STUDENT_PROFILE);
      setIsLoading(false);
    }, 600);
  };

  const signupWithEmail = async (email: string, _pass: string, name: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const newUser: Profile = {
        ...DEMO_USER_PROFILE,
        email,
        display_name: name
      };
      setUser(newUser);
      setStudentProfile({
        ...DEMO_STUDENT_PROFILE,
        name
      });
      setIsLoading(false);
    }, 600);
  };

  const logout = async () => {
    setUser(null);
    setStudentProfile(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('schemeconnect_profile');
    }
  };

  const updateStudentProfile = (updated: Partial<StudentProfile>) => {
    setStudentProfile(prev => {
      const next = prev ? { ...prev, ...updated } : ({ ...DEMO_STUDENT_PROFILE, ...updated } as StudentProfile);
      if (typeof window !== 'undefined') {
        localStorage.setItem('schemeconnect_profile', JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        studentProfile,
        isLoading,
        isAdmin: user?.role === 'admin',
        loginWithGoogle,
        loginWithEmail,
        signupWithEmail,
        logout,
        updateStudentProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
