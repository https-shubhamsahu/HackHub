
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { ProfileForm } from "./components/profile-form";
import { ProfileDisplay } from "./components/profile-display";
import { Button } from "@/components/ui/button";
import { X, Loader2 } from "lucide-react";
import { useDoc } from "@/firebase/firestore/use-doc";
import type { UserProfile } from "@/lib/types";
import { doc } from "firebase/firestore";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user?.uid]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (!isProfileLoading) {
      const profileExists = !!userProfile;
      setHasProfile(profileExists);
      setIsEditing(!profileExists); // Enter edit mode if profile doesn't exist
    }
  }, [isProfileLoading, userProfile]);

  const handleSave = () => {
    setHasProfile(true);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };
  
  const handleCancel = () => {
      if(hasProfile) {
          setIsEditing(false);
      } else {
          // Maybe show a toast or message that profile is required
      }
  }

  if (isUserLoading || isProfileLoading || !user) {
    return (
      <div className="container max-w-screen-md py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-screen-md py-12">
      <div className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          {hasProfile ? 'Your Profile' : 'Create Your Profile'}
        </h1>
        <p className="text-lg text-muted-foreground">
          {hasProfile 
            ? 'Keep your information up to date to get the best teammate matches.'
            : 'Fill out your profile to start finding teammates and competitions.'
          }
        </p>
      </div>

      <div className="relative">
        {isEditing ? (
          <>
            <ProfileForm onSave={handleSave} user={user} userProfile={userProfile} />
            {hasProfile && (
                 <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4"
                    onClick={handleCancel}
                >
                    <X className="h-5 w-5" />
                    <span className="sr-only">Cancel editing</span>
                </Button>
            )}
          </>
        ) : (
          userProfile && <ProfileDisplay onEdit={handleEdit} userProfile={userProfile} />
        )}
      </div>
    </div>
  );
}
