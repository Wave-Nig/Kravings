'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, ArrowDownCircle } from 'lucide-react';

const WalletPage = () => {
  // Mock user data, replace with actual data
  const user = {
    role: 'consumer', // or 'vendor'
    balance: 50000.00
  };

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">My Wallet</CardTitle>
          <CardDescription>Manage your funds and transactions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">Current Balance</p>
            <p className="text-4xl font-bold">₦{user.balance.toFixed(2)}</p>
          </div>

          <Tabs defaultValue={user.role === 'consumer' ? "fund" : "withdraw"} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              {user.role === 'consumer' && <TabsTrigger value="fund">Fund Wallet</TabsTrigger>}
              <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
            </TabsList>
            
            {user.role === 'consumer' && (
              <TabsContent value="fund">
                <Card>
                  <CardHeader>
                    <CardTitle>Fund Your Wallet</CardTitle>
                    <CardDescription>Add money to your Kravings wallet.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount-fund">Amount (₦)</Label>
                      <Input id="amount-fund" type="number" placeholder="e.g., 5000" />
                    </div>
                    <Button className="w-full">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Proceed to Payment
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            )}

            <TabsContent value="withdraw">
              <Card>
                <CardHeader>
                  <CardTitle>Withdraw Funds</CardTitle>
                  <CardDescription>Transfer money from your wallet to your bank account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-2">
                    <Label htmlFor="amount-withdraw">Amount (₦)</Label>
                    <Input id="amount-withdraw" type="number" placeholder="e.g., 10000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bank-account">Bank Account</Label>
                    <Input id="bank-account" placeholder="Link your bank account in settings" readOnly />
                  </div>
                  <Button className="w-full">
                    <ArrowDownCircle className="mr-2 h-4 w-4" />
                    Withdraw
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

        </CardContent>
      </Card>
    </div>
  );
};

export default WalletPage;
