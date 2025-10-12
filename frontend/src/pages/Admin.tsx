import { useState, useEffect } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Activity, Database, Trash2, UserCog } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import adminService from "../services/adminService";
import { User } from "../services/authService";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTasks: 0,
    totalExpenses: 0,
    totalExpenseAmount: 0,
    usersByRole: [] as { _id: string; count: number }[],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [usersData, statsData] = await Promise.all([
        adminService.getAllUsers(),
        adminService.getDashboardStats(),
      ]);
      setUsers(usersData);
      setStats(statsData);
    } catch (error: any) {
      toast.error("Failed to fetch admin data");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteUserId) return;

    // Prevent deleting yourself
    if (deleteUserId === currentUser?._id) {
      toast.error("You cannot delete your own account");
      setDeleteUserId(null);
      return;
    }

    try {
      await adminService.deleteUser(deleteUserId);
      toast.success("User deleted successfully");
      fetchData();
    } catch (error: any) {
      toast.error("Failed to delete user");
      console.error(error);
    } finally {
      setDeleteUserId(null);
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: "user" | "admin") => {
    // Prevent changing your own role
    if (userId === currentUser?._id) {
      toast.error("You cannot change your own role");
      return;
    }

    try {
      setUpdatingUserId(userId);
      await adminService.updateUser(userId, { role: newRole });
      toast.success("User role updated successfully");
      fetchData();
    } catch (error: any) {
      toast.error("Failed to update user role");
      console.error(error);
    } finally {
      setUpdatingUserId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navigation />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  const adminCount = stats.usersByRole.find(r => r._id === 'admin')?.count || 0;
  const userCount = stats.usersByRole.find(r => r._id === 'user')?.count || 0;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users and monitor system activity</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalUsers}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {adminCount} admins, {userCount} users
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalTasks}</p>
                  <p className="text-xs text-muted-foreground mt-1">All users combined</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/10">
                  <Activity className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalExpenses}</p>
                  <p className="text-xs text-muted-foreground mt-1">All expense records</p>
                </div>
                <div className="p-3 rounded-lg bg-info/10">
                  <Database className="h-6 w-6 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                  <p className="text-3xl font-bold text-foreground">
                    ${stats.totalExpenseAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">All expenses</p>
                </div>
                <div className="p-3 rounded-lg bg-destructive/10">
                  <Database className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users Management */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCog className="h-5 w-5" />
              User Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            {users.length > 0 ? (
              <div className="space-y-4">
                {users.map((user) => (
                  <div 
                    key={user._id} 
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors gap-4"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <Select 
                        value={user.role} 
                        onValueChange={(value: "user" | "admin") => handleUpdateUserRole(user._id, value)}
                        disabled={user._id === currentUser?._id || updatingUserId === user._id}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="user">User</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>

                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>

                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setDeleteUserId(user._id)}
                        disabled={user._id === currentUser?._id}
                        title={user._id === currentUser?._id ? "Cannot delete yourself" : "Delete user"}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No users found</p>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteUserId} onOpenChange={() => setDeleteUserId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this user? This will permanently delete the user account and all their associated data (tasks and expenses). This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete User
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
