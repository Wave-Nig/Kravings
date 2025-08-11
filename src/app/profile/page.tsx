'use client';

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User, updateProfile, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [otpSent, setOtpSent] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const docRef = doc(db, 'users', currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data);
          setFullName(data.fullName || currentUser.displayName || '');
          setEmail(data.email || currentUser.email || '');
          setPhone(data.phone || currentUser.phoneNumber || '');
        }
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      // Note: updating email with firebase requires re-authentication. 
      // This example focuses on updating non-sensitive data in firestore.
      await setDoc(doc(db, "users", user.uid), {
        fullName: fullName,
        phone: phone, // We assume phone is verified separately
      }, { merge: true });
      
      if (user.displayName !== fullName) {
        await updateProfile(user, { displayName: fullName });
      }

      toast({ title: 'Profile updated successfully!' });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Update failed',
        description: error.message,
      });
    }
  };

  const handleSendOtp = async () => {
    if (!phone) {
      toast({ variant: 'destructive', title: 'Please enter a phone number' });
      return;
    }
    try {
      const appVerifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, phone, appVerifier);
      setConfirmationResult(result);
      setOtpSent(true);
      toast({ title: 'OTP sent successfully!' });
    } catch (error: any) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Failed to send OTP',
        description: 'Please make sure you have entered a valid number and the reCAPTCHA is working.',
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      toast({ variant: 'destructive', title: 'Please enter the OTP' });
      return;
    }
    try {
      await confirmationResult.confirm(otp);
      if (user) {
        await setDoc(doc(db, "users", user.uid), { phoneVerified: true, phone }, { merge: true });
      }
      setOtpSent(false);
      setUserData({ ...userData, phoneVerified: true });
      toast({ title: 'Phone number verified successfully!' });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'OTP Verification Failed',
        description: error.message,
      });
    }
  };

  if (!user || !userData) {
    return <div>Loading...</div>; // Or a skeleton loader
  }

  return (
    <div className="flex justify-center items-start py-8">
      <div id="recaptcha-container"></div>
      <Card className="w-full max-w-2xl">
        <form onSubmit={handleSave}>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>Manage your account settings.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} readOnly disabled />
                <p className="text-xs text-muted-foreground">
                  Changing email requires re-authentication. This feature is currently disabled.
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex items-center gap-2">
                  <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={otpSent || userData?.phoneVerified} />
                  {!userData?.phoneVerified && !otpSent && (
                    <Button type="button" variant="outline" onClick={handleSendOtp}>
                      Send OTP
                    </Button>
                  )}
                  {userData?.phoneVerified && <span className="text-sm text-green-600">Verified</span>}
                </div>
                 {!userData?.phoneVerified && (
                    <p className="text-xs text-muted-foreground">
                      Users who sign up with Google must verify their phone number.
                    </p>
                  )}
              </div>
              {otpSent && (
                <div className="grid gap-2 p-4 border rounded-md">
                   <Label htmlFor="otp">Enter OTP</Label>
                    <div className="flex items-center gap-2">
                      <Input id="otp" type="text" value={otp} onChange={(e) => setOtp(e.target.value)} />
                      <Button type="button" onClick={handleVerifyOtp}>Verify OTP</Button>
                    </div>
                </div>
              )}
              <div className="grid gap-2">
                <Label>Role</Label>
                <p className="text-sm capitalize text-muted-foreground p-2 bg-secondary rounded-md">{userData?.role}</p>
              </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">Save Changes</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

declare global {
  interface Window {
    recaptchaVerifier: any;
  }
}
