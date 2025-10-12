import { useState, useEffect } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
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
  ArrowLeft, 
  Edit, 
  Calendar, 
  Flag, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  User,
  Tag,
  Trash2
} from "lucide-react";
import taskService, { Task } from "../services/taskService";

export default function ViewTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTask(id);
    }
  }, [id]);

  const fetchTask = async (taskId: string) => {
    try {
      setIsLoading(true);
      const data = await taskService.getTaskById(taskId);
      setTask(data);
    } catch (error: any) {
      toast.error("Failed to fetch task details");
      console.error(error);
      navigate("/tasks");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTask = async () => {
    if (!task) return;
    
    try {
      setIsDeleting(true);
      await taskService.deleteTask(task._id);
      toast.success("Task deleted successfully!");
      navigate("/tasks");
    } catch (error: any) {
      toast.error("Failed to delete task");
      console.error(error);
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors: { [key: string]: string } = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
    };
    return colors[priority] || colors.medium;
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      pending: "bg-gray-100 text-gray-800",
      'in-progress': "bg-blue-100 text-blue-800",
      completed: "bg-green-100 text-green-800",
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'in-progress':
        return <AlertCircle className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'low':
        return <Flag className="h-4 w-4 text-green-600" />;
      case 'medium':
        return <Flag className="h-4 w-4 text-yellow-600" />;
      case 'high':
        return <Flag className="h-4 w-4 text-red-600" />;
      default:
        return <Flag className="h-4 w-4 text-yellow-600" />;
    }
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status === 'completed') return false;
    return new Date(dueDate) < new Date();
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

  if (!task) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">Task not found</p>
              <Button onClick={() => navigate("/tasks")}>
                Back to Tasks
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate("/tasks")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Task Details</h1>
            <p className="text-muted-foreground">View task information</p>
          </div>
        </div>

        {/* Task Details Card */}
        <div className="max-w-2xl mx-auto">
          <Card className="animate-fade-in">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="text-2xl flex-1">{task.title}</CardTitle>
                <div className="flex gap-2">
                  <Badge className={`${getStatusColor(task.status)} capitalize flex items-center gap-1`}>
                    {getStatusIcon(task.status)}
                    {task.status.replace('-', ' ')}
                  </Badge>
                  <Badge className={`${getPriorityColor(task.priority)} capitalize flex items-center gap-1`}>
                    {getPriorityIcon(task.priority)}
                    {task.priority}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Description */}
              {task.description && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Description</h3>
                  <p className="text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    {task.description}
                  </p>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Due Date */}
                {task.dueDate && (
                  <div className={`flex items-center gap-3 p-4 rounded-lg ${
                    isOverdue(task.dueDate, task.status) 
                      ? 'bg-red-50 border border-red-200' 
                      : 'bg-muted/50'
                  }`}>
                    <Calendar className={`h-5 w-5 ${
                      isOverdue(task.dueDate, task.status) 
                        ? 'text-red-600' 
                        : 'text-primary'
                    }`} />
                    <div>
                      <p className="text-sm text-muted-foreground">Due Date</p>
                      <p className={`font-medium ${
                        isOverdue(task.dueDate, task.status) 
                          ? 'text-red-600' 
                          : ''
                      }`}>
                        {new Date(task.dueDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                        {isOverdue(task.dueDate, task.status) && (
                          <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                            Overdue
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {/* Category */}
                {task.category && (
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Tag className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium capitalize">{task.category}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Completion Info */}
              {task.completed && task.completedAt && (
                <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm text-green-700">Completed</p>
                    <p className="font-medium text-green-800">
                      {new Date(task.completedAt).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              )}

              {/* Created/Updated Info */}
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                  {task.updatedAt !== task.createdAt && (
                    <span>Updated: {new Date(task.updatedAt).toLocaleDateString()}</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  onClick={() => navigate(`/tasks/${task._id}`)}
                  className="flex-1 gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Edit Task
                </Button>
                <Button 
                  variant="destructive"
                  onClick={() => setShowDeleteDialog(true)}
                  className="gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => navigate("/tasks")}
                  className="flex-1"
                >
                  Back to List
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{task?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTask}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
