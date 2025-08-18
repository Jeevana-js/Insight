
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/frontend/components/ui/card';
import { Button } from '@/frontend/components/ui/button';
import { Input } from '@/frontend/components/ui/input';
import { Label } from '@/frontend/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/frontend/components/ui/select';
import { Brush, Save, LockKeyhole } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </header>
      
      <form className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Demo Student" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="student@demo.com" />
              </div>
            </div>
          </CardContent>
           <CardFooter className="border-t pt-6">
             <Button>
                <Save className="mr-2" />
                Save Profile
             </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize your learning environment.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-2">
                  <Label htmlFor="theme">Theme</Label>
                   <Select defaultValue="dark">
                      <SelectTrigger className="w-full md:w-1/2" id="theme">
                          <SelectValue placeholder="Select theme" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="light">Light</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
               <div className="grid gap-2">
                  <Label htmlFor="classLevel">Class Level</Label>
                   <Select defaultValue="10">
                      <SelectTrigger className="w-full md:w-1/2" id="classLevel">
                          <SelectValue placeholder="Select class level" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="10">Class 10</SelectItem>
                          <SelectItem value="9" disabled>Class 9 (Coming Soon)</SelectItem>
                          <SelectItem value="11" disabled>Class 11 (Coming Soon)</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t pt-6">
             <Button>
                <Save className="mr-2" />
                Save Preferences
             </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>For security, please choose a strong password.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
               <div className="grid gap-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t pt-6">
             <Button>
                <LockKeyhole className="mr-2" />
                Change Password
             </Button>
          </CardFooter>
        </Card>

      </form>
    </div>
  );
}
