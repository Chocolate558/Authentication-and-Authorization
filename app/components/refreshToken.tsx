//'use client';
//
//import { useEffect, useState, useRef } from 'react';
//import { useRouter, redirect, RedirectType } from 'next/navigation';
//import { setAccessToken, removeAccessToken } from '@/app/lib/api';
//import { BookLoadingAnimation } from './loading';
//
//const API_URL = 'http://localhost:5000/api';
//
//export default function AuthLoader({ children }: { children: React.ReactNode }) {
//  const [loading, setLoading] = useState(true);
//  const router = useRouter();
//
//  useEffect(() => {
//
//    const tryAutoLogin = async () => {
//      try {
//        const res = await fetch(`${API_URL}/auth/refreshAccessToken`, {
//          method: 'POST',
//          credentials: 'include',
//          cache: 'no-store',
//        });
//
//        if (res.ok) {
//          const data = await res.json();
//          setAccessToken(data.accessToken);
//          router.replace(data.redirectUrl);
//        } else {
//          removeAccessToken();
//          router.replace('/landing');
//        }
//      } catch (err) {
//        console.error('Auto login error:', err);
//        removeAccessToken();
//        router.replace('/landing');
//      } finally {
//        setLoading(false);
//      }
//    };
//
//    tryAutoLogin();
//  }, []);
//
//  if (loading) return <BookLoadingAnimation />;
//
//  return <>{children}</>;
//}
//