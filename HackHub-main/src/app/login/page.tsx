"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser, initiateGoogleSignIn, handleRedirectResult } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chrome, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Handle redirect result on page load
  useEffect(() => {
    if (!auth) return;

    const checkRedirectResult = async () => {
      try {
        const result = await handleRedirectResult(auth);
        if (result?.user) {
          toast({
            title: "Welcome!",
            description: `Signed in as ${result.user.displayName || result.user.email}`,
          });
        }
      } catch (error: any) {
        console.error("Redirect sign-in error:", error);
        if (error.code !== 'auth/popup-closed-by-user') {
          toast({
            variant: "destructive",
            title: "Sign in failed",
            description: error.message || "Please try again.",
          });
        }
      }
    };

    checkRedirectResult();
  }, [auth, toast]);

  // Redirect to profile if user is logged in
  useEffect(() => {
    if (!isUserLoading && user) {
      router.push("/profile");
    }
  }, [user, isUserLoading, router]);

  const handleSignIn = async () => {
    if (!auth) return;
    
    setIsSigningIn(true);
    try {
      const result = await initiateGoogleSignIn(auth);
      
      // If popup succeeded, result will be returned
      if (result?.user) {
        toast({
          title: "Welcome!",
          description: `Signed in as ${result.user.displayName || result.user.email}`,
        });
        router.push("/profile");
      }
      // If redirect was used, result will be null and page will reload
    } catch (error: any) {
      console.error("Sign in error:", error);
      setIsSigningIn(false);
      
      if (error.code !== 'auth/popup-closed-by-user') {
        toast({
          variant: "destructive",
          title: "Sign in failed",
          description: error.message || "Please try again.",
        });
      }
    }
  };

  // Show loading while checking auth state
  if (isUserLoading || user) {
    return (
      <div className="container max-w-screen-md py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-screen-sm py-20 flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <div className="relative w-full">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] -z-10 bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary))_0%,_transparent_40%)] opacity-30"></div>
        <Card className="bg-background/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">
              Join the Hub
            </CardTitle>
            <CardDescription>
              Sign in to start finding teammates and competitions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={handleSignIn} 
              className="w-full font-semibold"
              disabled={isSigningIn}
            >
              {isSigningIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Chrome className="mr-2 h-4 w-4" />
                  Sign in with Google
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
