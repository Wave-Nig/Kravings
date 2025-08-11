'use client';

import React from 'react';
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

export default function ProfilePage() {

  const handleVerifyPhone = () => {
    // Logic to send OTP and verify phone number
    alert("An OTP has been sent to your phone number for verification.");
  };

  return (
    <div className="flex justify-center items-start py-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>Manage your account settings.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="John Doe" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="john.doe@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="flex items-center gap-2">
                <Input id="phone" type="tel" defaultValue="+234 123 456 7890" />
                <Button type="button" variant="outline" onClick={handleVerifyPhone}>
                  Verify
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Users who sign up with Google must verify their phone number.
              </p>
            </div>
            <div className="grid gap-2">
              <Label>Role</Label>
              <p className="text-sm text-muted-foreground p-2 bg-secondary rounded-md">Consumer</p>
            </div>

          </form>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
