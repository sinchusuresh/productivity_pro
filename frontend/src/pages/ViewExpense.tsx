import { useState, useEffect } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Edit, Calendar, DollarSign, CreditCard, Tag, Trash2 } from "lucide-react";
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
import expenseService, { Expense } from "../services/expenseService";

export default function ViewExpense() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchExpense(id);
    }
  }, [id]);

  const fetchExpense = async (expenseId: string) => {
    try {
      setIsLoading(true);
      const data = await expenseService.getExpenseById(expenseId);
      setExpense(data);
    } catch (error: any) {
      toast.error("Failed to fetch expense details");
      console.error(error);
      navigate("/expenses");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteExpense = async () => {
    if (!expense) return;
    
    try {
      setIsDeleting(true);
      await expenseService.deleteExpense(expense._id);
      toast.success("Expense deleted successfully!");
      navigate("/expenses");
    } catch (error: any) {
      toast.error("Failed to delete expense");
      console.error(error);
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      food: "bg-orange-100 text-orange-800",
      transport: "bg-blue-100 text-blue-800",
      entertainment: "bg-purple-100 text-purple-800",
      utilities: "bg-green-100 text-green-800",
      healthcare: "bg-red-100 text-red-800",
      education: "bg-yellow-100 text-yellow-800",
      shopping: "bg-pink-100 text-pink-800",
      others: "bg-gray-100 text-gray-800",
    };
    return colors[category] || colors.others;
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'cash':
        return '💵';
      case 'card':
        return '💳';
      case 'upi':
        return '📱';
      case 'bank-transfer':
        return '🏦';
      default:
        return '💳';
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

  if (!expense) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">Expense not found</p>
              <Button onClick={() => navigate("/expenses")}>
                Back to Expenses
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
            onClick={() => navigate("/expenses")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Expense Details</h1>
            <p className="text-muted-foreground">View expense information</p>
          </div>
        </div>

        {/* Expense Details Card */}
        <div className="max-w-2xl mx-auto">
          <Card className="animate-fade-in">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">{expense.title}</CardTitle>
                <Badge className={`${getCategoryColor(expense.category)} capitalize`}>
                  {expense.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Amount */}
              <div className="flex items-center gap-3 p-4 bg-destructive/10 rounded-lg">
                <DollarSign className="h-6 w-6 text-destructive" />
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="text-2xl font-bold text-destructive">
                    ${expense.amount.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Description */}
              {expense.description && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Description</h3>
                  <p className="text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    {expense.description}
                  </p>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Payment Method */}
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Payment Method</p>
                    <p className="font-medium capitalize flex items-center gap-2">
                      <span>{getPaymentMethodIcon(expense.paymentMethod)}</span>
                      {expense.paymentMethod.replace('-', ' ')}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">
                      {new Date(expense.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Created/Updated Info */}
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Created: {new Date(expense.createdAt).toLocaleDateString()}</span>
                  {expense.updatedAt !== expense.createdAt && (
                    <span>Updated: {new Date(expense.updatedAt).toLocaleDateString()}</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  onClick={() => navigate(`/expenses/${expense._id}`)}
                  className="flex-1 gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Edit Expense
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
                  onClick={() => navigate("/expenses")}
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
            <AlertDialogTitle>Delete Expense</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{expense?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteExpense}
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
