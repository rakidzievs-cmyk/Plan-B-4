import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { 
  LogOut, Users, Plus, Trash2, Edit2, Clock, Trophy, 
  History, Key, RefreshCw, ChevronDown, ChevronUp, X,
  UserPlus, Settings, FileText, ShieldPlus
} from "lucide-react";
import { getUsers, saveUsers, createUser as createNewUser, deleteUser as removeUser, addPlaySession, User, createAdmin } from "@/lib/users";
import { getContent, saveContent, resetContent, SiteContent } from "@/lib/content";

type TabType = "users" | "content" | "settings";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("users");
  const [users, setUsers] = useState<User[]>([]);
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editHours, setEditHours] = useState("");
  const [editPoints, setEditPoints] = useState("");
  const [addHours, setAddHours] = useState("");
  const [changePasswordUsername, setChangePasswordUsername] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [confirmAdminPassword, setConfirmAdminPassword] = useState("");
  const [newAdminUsername, setNewAdminUsername] = useState("");
  const [newAdminNewPassword, setNewAdminNewPassword] = useState("");
  const [content, setContent] = useState<SiteContent>(getContent());
  const [currentAdminUsername, setCurrentAdminUsername] = useState("");

  useEffect(() => {
    // Check admin session
    const session = localStorage.getItem("adminSession");
    if (!session) {
      navigate("/admin-login");
      return;
    }
    
    const sessionData = JSON.parse(session);
    setCurrentAdminUsername(sessionData.username);

    // Load users from storage
    setUsers(getUsers());
  }, [navigate]);

  const refreshUsers = () => {
    setUsers(getUsers());
  };

  const handleLogout = () => {
    localStorage.removeItem("adminSession");
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleAddHours = (userId: string) => {
    const hours = parseInt(addHours);
    if (isNaN(hours) || hours <= 0) {
      toast.error("Please enter valid hours");
      return;
    }

    const updated = addPlaySession(userId, hours);
    if (updated) {
      refreshUsers();
      toast.success(`Added ${hours} hours to User ${userId}`);
      setAddHours("");
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setEditHours(String(user.totalHours));
    setEditPoints(String(user.totalPoints));
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (!editingUser) return;
    
    const hours = parseInt(editHours);
    const points = parseInt(editPoints);
    
    if (isNaN(hours) || isNaN(points)) {
      toast.error("Please enter valid numbers");
      return;
    }

    const allUsers = getUsers();
    const updatedUsers = allUsers.map(u => {
      if (u.id === editingUser.id) {
        return { ...u, totalHours: hours, totalPoints: points };
      }
      return u;
    });
    saveUsers(updatedUsers);
    refreshUsers();

    toast.success(`Updated User ${editingUser.id}`);
    setShowEditModal(false);
    setEditingUser(null);
  };

  const handleResetUser = (userId: string) => {
    if (!confirm(`Are you sure you want to reset User ${userId}? This will clear all hours and points.`)) {
      return;
    }

    const allUsers = getUsers();
    const updatedUsers = allUsers.map(u => {
      if (u.id === userId) {
        return { ...u, totalHours: 0, totalPoints: 0, history: [] };
      }
      return u;
    });
    saveUsers(updatedUsers);
    refreshUsers();

    toast.success(`Reset User ${userId}`);
  };

  const handleDeleteUser = (userId: string) => {
    if (!confirm(`Are you sure you want to delete User ${userId}? This action cannot be undone.`)) {
      return;
    }

    removeUser(userId);
    refreshUsers();
    toast.success(`Deleted User ${userId}`);
  };

  const handleCreateUser = () => {
    const { userId, password } = createNewUser();
    refreshUsers();
    setShowAddModal(false);
    toast.success(`Created User ${userId} with password: ${password}`);
  };

  const handleChangeAdminPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changePasswordUsername) {
      toast.error("Please enter admin username");
      return;
    }
    if (newAdminPassword !== confirmAdminPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newAdminPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    
    // Check if it's the main admin
    if (changePasswordUsername === "admin") {
      localStorage.setItem("adminPassword", newAdminPassword);
      toast.success("Main admin password updated successfully");
    } else {
      // Update created admin password
      const admins = JSON.parse(localStorage.getItem("planb_admins") || "[]");
      const adminIndex = admins.findIndex((a: any) => a.username === changePasswordUsername);
      if (adminIndex === -1) {
        toast.error("Admin username not found");
        return;
      }
      admins[adminIndex].password = newAdminPassword;
      localStorage.setItem("planb_admins", JSON.stringify(admins));
      toast.success(`Password for "${changePasswordUsername}" updated successfully`);
    }
    
    setChangePasswordUsername("");
    setNewAdminPassword("");
    setConfirmAdminPassword("");
  };

  const handleContentChange = (key: keyof SiteContent, value: string) => {
    setContent(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveContent = () => {
    saveContent(content);
    toast.success("Content saved successfully! Refresh pages to see changes.");
  };

  const handleResetContent = () => {
    if (!confirm("Reset all content to defaults? This cannot be undone.")) return;
    const defaults = resetContent();
    setContent(defaults);
    toast.success("Content reset to defaults");
  };

  const tabs = [
    { id: "users" as TabType, label: "Users", icon: Users },
    { id: "content" as TabType, label: "Content", icon: FileText },
    { id: "settings" as TabType, label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold text-secondary">
                PLAN B - ADMIN PANEL
              </span>
            </div>
            
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-[1px] ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Users Tab */}
        {activeTab === "users" && (
          <>
            {/* Stats Overview */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <Card variant="neon">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <p className="font-display text-3xl font-bold">{users.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="neon-pink">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Hours</p>
                      <p className="font-display text-3xl font-bold">
                        {users.reduce((acc, u) => acc + u.totalHours, 0)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="glass">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Points</p>
                      <p className="font-display text-3xl font-bold">
                        {users.reduce((acc, u) => acc + u.totalPoints, 0)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* User Management */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    User Management
                  </CardTitle>
                  <CardDescription>View and manage all users</CardDescription>
                </div>
                <Button variant="neon-solid" onClick={() => setShowAddModal(true)}>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div 
                      key={user.id}
                      className="border border-border rounded-lg overflow-hidden"
                    >
                      {/* User Row */}
                      <div className="p-4 bg-card hover:bg-muted/30 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                            <button
                              onClick={() => setExpandedUser(expandedUser === user.id ? null : user.id)}
                              className="flex items-center gap-2 text-left"
                            >
                              {expandedUser === user.id ? (
                                <ChevronUp className="w-4 h-4 text-muted-foreground" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                              )}
                              <span className="font-display font-bold text-lg">#{user.id}</span>
                            </button>
                            <div className="hidden sm:flex items-center gap-6 text-sm">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4 text-primary" />
                                {user.totalHours}h
                              </span>
                              <span className="flex items-center gap-1">
                                <Trophy className="w-4 h-4 text-secondary" />
                                {user.totalPoints}pts
                              </span>
                              <span className="text-muted-foreground">
                                Last: {user.lastActivity}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="ghost" onClick={() => handleEditUser(user)}>
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => handleResetUser(user.id)}>
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDeleteUser(user.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Mobile Stats */}
                        <div className="flex sm:hidden items-center gap-4 mt-3 text-sm">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-primary" />
                            {user.totalHours}h
                          </span>
                          <span className="flex items-center gap-1">
                            <Trophy className="w-4 h-4 text-secondary" />
                            {user.totalPoints}pts
                          </span>
                        </div>
                      </div>

                      {/* Expanded Section */}
                      {expandedUser === user.id && (
                        <div className="p-4 bg-muted/30 border-t border-border">
                          {/* Add Hours Section */}
                          <div className="mb-6 p-4 bg-card rounded-lg border border-border">
                            <h4 className="font-medium mb-3 flex items-center gap-2">
                              <Plus className="w-4 h-4 text-primary" />
                              Add Play Session
                            </h4>
                            <div className="flex items-end gap-3">
                              <div className="flex-1">
                                <Label className="text-sm text-muted-foreground">Hours Played</Label>
                                <Input
                                  type="number"
                                  placeholder="Enter hours"
                                  value={addHours}
                                  onChange={(e) => setAddHours(e.target.value)}
                                  min="1"
                                />
                              </div>
                              <Button 
                                variant="neon-solid"
                                onClick={() => handleAddHours(user.id)}
                                disabled={!addHours}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Hours
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">
                              Points will be calculated automatically based on the formula: n(n+1)/2
                            </p>
                          </div>

                          {/* Play History */}
                          <h4 className="flex items-center gap-2 font-medium mb-3">
                            <History className="w-4 h-4 text-primary" />
                            Play History
                          </h4>
                          {user.history.length > 0 ? (
                            <div className="space-y-2">
                              {user.history.map((entry, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-card rounded-lg">
                                  <span>{entry.date}</span>
                                  <div className="flex items-center gap-4 text-sm">
                                    <span>{entry.hours}h</span>
                                    <span className="text-primary font-medium">+{entry.points}pts</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-muted-foreground text-sm">No history yet</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {users.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      No users yet. Click "Add User" to create one.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Content Tab */}
        {activeTab === "content" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-bold">Content Management</h2>
                <p className="text-muted-foreground">Edit all text content across the website</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleResetContent}>
                  Reset to Defaults
                </Button>
                <Button variant="neon-solid" onClick={handleSaveContent}>
                  Save All Changes
                </Button>
              </div>
            </div>

            {/* Home Page Content */}
            <Card>
              <CardHeader>
                <CardTitle>Home Page</CardTitle>
                <CardDescription>Main landing page content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Hero Tagline</Label>
                  <Input
                    value={content.heroTagline}
                    onChange={(e) => handleContentChange("heroTagline", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Hero Description</Label>
                  <Textarea
                    value={content.heroDescription}
                    onChange={(e) => handleContentChange("heroDescription", e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Features Section Title</Label>
                    <Input
                      value={content.featuresTitle}
                      onChange={(e) => handleContentChange("featuresTitle", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Features Section Subtitle</Label>
                    <Input
                      value={content.featuresSubtitle}
                      onChange={(e) => handleContentChange("featuresSubtitle", e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Feature 1 Title</Label>
                    <Input
                      value={content.feature1Title}
                      onChange={(e) => handleContentChange("feature1Title", e.target.value)}
                    />
                    <Textarea
                      value={content.feature1Description}
                      onChange={(e) => handleContentChange("feature1Description", e.target.value)}
                      rows={2}
                      placeholder="Description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Feature 2 Title</Label>
                    <Input
                      value={content.feature2Title}
                      onChange={(e) => handleContentChange("feature2Title", e.target.value)}
                    />
                    <Textarea
                      value={content.feature2Description}
                      onChange={(e) => handleContentChange("feature2Description", e.target.value)}
                      rows={2}
                      placeholder="Description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Feature 3 Title</Label>
                    <Input
                      value={content.feature3Title}
                      onChange={(e) => handleContentChange("feature3Title", e.target.value)}
                    />
                    <Textarea
                      value={content.feature3Description}
                      onChange={(e) => handleContentChange("feature3Description", e.target.value)}
                      rows={2}
                      placeholder="Description"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Points Section Content */}
            <Card>
              <CardHeader>
                <CardTitle>Points Section</CardTitle>
                <CardDescription>Points system explainer content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Points Section Title</Label>
                  <Input
                    value={content.pointsTitle}
                    onChange={(e) => handleContentChange("pointsTitle", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Points Section Description</Label>
                  <Textarea
                    value={content.pointsDescription}
                    onChange={(e) => handleContentChange("pointsDescription", e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Formula Card Title</Label>
                    <Input
                      value={content.formulaTitle}
                      onChange={(e) => handleContentChange("formulaTitle", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Formula Description</Label>
                    <Input
                      value={content.formulaDescription}
                      onChange={(e) => handleContentChange("formulaDescription", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Section Content */}
            <Card>
              <CardHeader>
                <CardTitle>Call to Action</CardTitle>
                <CardDescription>Bottom CTA section content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>CTA Title</Label>
                  <Input
                    value={content.ctaTitle}
                    onChange={(e) => handleContentChange("ctaTitle", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>CTA Description</Label>
                  <Textarea
                    value={content.ctaDescription}
                    onChange={(e) => handleContentChange("ctaDescription", e.target.value)}
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Customer Portal Content */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Portal</CardTitle>
                <CardDescription>Customer dashboard content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Welcome Message</Label>
                    <Input
                      value={content.customerWelcome}
                      onChange={(e) => handleContentChange("customerWelcome", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Subtitle</Label>
                    <Input
                      value={content.customerSubtitle}
                      onChange={(e) => handleContentChange("customerSubtitle", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Footer Content */}
            <Card>
              <CardHeader>
                <CardTitle>Footer</CardTitle>
                <CardDescription>Footer content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label>Copyright Text</Label>
                  <Input
                    value={content.footerCopyright}
                    onChange={(e) => handleContentChange("footerCopyright", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="max-w-xl space-y-6">
            <Card variant="neon-pink">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5" />
                  Admin Password
                </CardTitle>
                <CardDescription>Change your admin login password</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangeAdminPassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Admin Username</Label>
                    <Input
                      type="text"
                      placeholder="Enter admin username"
                      value={changePasswordUsername}
                      onChange={(e) => setChangePasswordUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input
                      type="password"
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Confirm Password</Label>
                    <Input
                      type="password"
                      value={confirmAdminPassword}
                      onChange={(e) => setConfirmAdminPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" variant="secondary" className="w-full">
                    Update Password
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card variant="neon">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldPlus className="w-5 h-5" />
                  Add Admin Account
                </CardTitle>
                <CardDescription>Create a new admin account (only visible to you)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Username</Label>
                    <Input
                      type="text"
                      placeholder="Enter username"
                      value={newAdminUsername}
                      onChange={(e) => setNewAdminUsername(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter password"
                      value={newAdminNewPassword}
                      onChange={(e) => setNewAdminNewPassword(e.target.value)}
                    />
                  </div>
                  <Button 
                    variant="neon-solid" 
                    className="w-full"
                    onClick={() => {
                      if (!newAdminUsername || !newAdminNewPassword) {
                        toast.error("Please fill in all fields");
                        return;
                      }
                      if (newAdminNewPassword.length < 6) {
                        toast.error("Password must be at least 6 characters");
                        return;
                      }
                      const success = createAdmin(newAdminUsername, newAdminNewPassword, currentAdminUsername);
                      if (success) {
                        toast.success(`Admin account "${newAdminUsername}" created`);
                        setNewAdminUsername("");
                        setNewAdminNewPassword("");
                      } else {
                        toast.error("Username already exists");
                      }
                    }}
                  >
                    <ShieldPlus className="w-4 h-4 mr-2" />
                    Create Admin
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Created admin accounts are private and won't be visible to other admins.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card variant="neon" className="w-full max-w-md animate-slide-up">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Create New User</CardTitle>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                A new user will be created with a sequential ID and temporary password.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="neon-solid" className="flex-1" onClick={handleCreateUser}>
                  Create User
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card variant="neon" className="w-full max-w-md animate-slide-up">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Edit User #{editingUser.id}</CardTitle>
              <button onClick={() => setShowEditModal(false)}>
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Total Hours</Label>
                  <Input
                    type="number"
                    value={editHours}
                    onChange={(e) => setEditHours(e.target.value)}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Total Points</Label>
                  <Input
                    type="number"
                    value={editPoints}
                    onChange={(e) => setEditPoints(e.target.value)}
                    min="0"
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setShowEditModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="neon-solid" className="flex-1" onClick={handleSaveEdit}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
