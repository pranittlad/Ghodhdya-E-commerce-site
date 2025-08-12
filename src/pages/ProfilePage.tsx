import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { fetchUserProfile } from '@/lib/supabase';
import { Profile } from '@/types/profile';
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProfile = async () => {
      if (!user) return;

      setLoading(true);
      const userProfile = await fetchUserProfile(user.id);
      setProfile(userProfile || null);
      setLoading(false);
    };

    if (user !== undefined) {
      getProfile();
    }
  }, [user]);

  // Handle when AuthContext is still loading
  if (user === undefined) {
    return <div className="py-20 text-center text-gray-600">Loading user data...</div>;
  }

  // Handle when user is not logged in
  if (!user) {
    return (
      <div className="py-20 text-center text-gray-700">
        <p>You must be logged in to access your profile.</p>
      </div>
    );
  }

  const displayName = profile?.full_name || "Guest";
  const avatarUrl = profile?.avatar_url || "/placeholder.svg";

  return (
    <div className="container mx-auto py-20 px-4 max-w-2xl">
      <div className="bg-white shadow-md rounded-2xl p-8 flex flex-col items-center text-center">
        {loading ? (
          <Skeleton className="w-24 h-24 rounded-full mb-4" />
        ) : (
          <Avatar className="w-24 h-24 mb-4">
            <AvatarImage src={avatarUrl} alt={displayName} />
            <AvatarFallback>{displayName.charAt(0)}</AvatarFallback>
          </Avatar>
        )}

        {loading ? (
          <>
            <Skeleton className="w-48 h-6 mb-2" />
            <Skeleton className="w-64 h-4" />
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-gray-800 mb-1">{displayName}</h2>
            <p className="text-gray-600">{user.email}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
