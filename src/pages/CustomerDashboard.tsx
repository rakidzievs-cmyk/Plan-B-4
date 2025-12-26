import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { LogOut, Clock, Trophy, History, Key, User } from "lucide-react";
import logo from "@/assets/logo.png";
import { getUserById, User as UserType } from "@/lib/users";
import { getContent } from "@/lib/content";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string>("");
  const [userData, setUserData] = useState<UserType | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const content = getContent();

  useEffect(() => {
    // Check if user is logged in
    const session = localStorage.getItem("customerSession");
    if (!session) {
      navigate("/customer-login");
      return;
    }

    const { userId: storedUserId } = JSON.parse(session);
    setUserId(storedUserId);

    // Load user data from storage
    const user = getUserById(storedUserId);
    if (user) {
      setUserData(user);
    }
  }, [navigate]);

  // Refresh user data periodically
  useEffect(() => {
    if (!userId) return;
    
    const interval = setInterval(() => {
      const user = getUserById(userId);
      if (user) {
        setUserData(user);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [userId]);

  const handleLogout = () => {
    localStorage.removeItem("customerSession");
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    // Will be replaced with actual backend call
    toast.success("Password updated successfully");
    setShowPasswordModal(false);
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Plan B" className="h-12 w-auto" />
              <span className="font-display text-lg font-bold text-primary hidden sm:block">
                PLAN B
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-primary" />
                <span className="font-display font-bold">{userId}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">
            {content.customerWelcome} <span className="text-primary">{userId}</span>
          </h1>
          <p className="text-muted-foreground">
            {content.customerSubtitle}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card variant="neon" className="animate-slide-up">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Play Time</p>
                  <p className="font-display text-3xl font-bold">{userData?.totalHours || 0} hrs</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card variant="neon-pink" className="animate-slide-up" style={{ animationDelay: "100ms" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                  <p className="font-display text-3xl font-bold">{userData?.totalPoints || 0} pts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card variant="glass" className="animate-slide-up sm:col-span-2 lg:col-span-1" style={{ animationDelay: "200ms" }}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                  <User className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">User ID</p>
                  <p className="font-display text-3xl font-bold">{userId}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Play History */}
          <Card variant="default" className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Play History
              </CardTitle>
              <CardDescription>Your recent gaming sessions</CardDescription>
            </CardHeader>
            <CardContent>
              {userData?.history && userData.history.length > 0 ? (
                <div className="space-y-3">
                  {userData.history.map((entry, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{new Date(entry.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric"
                        })}</p>
                        <p className="text-sm text-muted-foreground">{entry.hours} hours played</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-primary">+{entry.points}</p>
                        <p className="text-xs text-muted-foreground">points</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No play history yet. Start gaming to earn points!
                </p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card variant="default">
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Manage your account settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => setShowPasswordModal(true)}
              >
                <Key className="w-4 h-4 mr-2" />
                Change Password
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card variant="neon" className="w-full max-w-md animate-slide-up">
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Enter your new password</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="outline" className="flex-1" onClick={() => setShowPasswordModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="neon-solid" className="flex-1">
                    Update
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
