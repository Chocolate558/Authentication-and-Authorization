'use client';
import { useEffect, useState } from 'react';
import { getMe, getAccessToken } from '@/app/lib/api';

type User = {
  name: string;
  email: string;
  // Add more fields as needed
};

export default function MePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;
    getMe(token).then(setUser).catch(console.error);
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Your Profile</h2>
      <div className="bg-white rounded-lg shadow p-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        {/* Add more fields as needed */}
      </div>
    </div>
  );
}