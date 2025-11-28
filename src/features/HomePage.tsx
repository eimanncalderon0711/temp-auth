import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Homepage: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-pink-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Welcome, {user?.first_name} {user?.last_name}! 👋</CardTitle>
            <CardDescription>
              You have successfully logged into your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">Username:</span>
                <p>{user?.username}</p>
              </div>
              <div>
                <span className="font-semibold">Email:</span>
                <p>{user?.email}</p>
              </div>
              <div>
                <span className="font-semibold">Full Name:</span>
                <p>{user?.full_name}</p>
              </div>
              <div>
                <span className="font-semibold">Role:</span>
                <p>{user?.is_staff ? 'Staff' : 'User'}</p>
              </div>
            </div>
            
            {user?.middle_name && (
              <div>
                <span className="font-semibold">Middle Name:</span>
                <p>{user.middle_name}</p>
              </div>
            )}
            
            <div className="pt-4">
              <p className="text-sm text-gray-600">
                Account created on: {user ? new Date(user.created_at).toLocaleDateString() : ''}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Homepage;