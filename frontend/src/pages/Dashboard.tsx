import { useEffect, useState } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { 
  DollarSign, 
  TrendingDown, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ListTodo,
  Receipt,
  Calendar
} from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import taskService, { Task } from "../services/taskService";
import expenseService, { Expense } from "../services/expenseService";
import { toast } from "sonner";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [taskStats, setTaskStats] = useState({ total: 0, completed: 0, pending: 0, inProgress: 0 });
  const [expenseStats, setExpenseStats] = useState({ totalExpenses: 0, totalAmount: 0, categoryBreakdown: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [tasksData, expensesData, taskStatsData, expenseStatsData] = await Promise.all([
        taskService.getTasks(),
        expenseService.getExpenses(),
        taskService.getTaskStats(),
        expenseService.getExpenseStats(),
      ]);

      setTasks(tasksData.slice(0, 5)); // Get recent 5 tasks
      setExpenses(expensesData.slice(0, 5)); // Get recent 5 expenses
      setTaskStats(taskStatsData);
      setExpenseStats(expenseStatsData);
    } catch (error: any) {
      toast.error("Failed to fetch dashboard data");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Transform expense stats for pie chart
  const expensesByCategoryData = expenseStats.categoryBreakdown.map((item, index) => ({
    name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
    value: Math.round((item.total / expenseStats.totalAmount) * 100) || 0,
    fill: [
      "hsl(var(--primary))",
      "hsl(342, 82%, 65%)",
      "hsl(var(--accent))",
      "hsl(262, 83%, 58%)",
      "hsl(38, 92%, 50%)",
      "hsl(199, 89%, 48%)",
      "hsl(120, 70%, 50%)",
      "hsl(280, 80%, 60%)",
    ][index % 8],
  }));

  const tasksByStatusData = [
    { status: "Pending", count: taskStats.pending, fill: "hsl(38, 92%, 50%)" },
    { status: "In Progress", count: taskStats.inProgress, fill: "hsl(199, 89%, 48%)" },
    { status: "Completed", count: taskStats.completed, fill: "hsl(var(--primary))" },
  ];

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

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your productivity overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 animate-fade-in">
          <StatCard
            title="Total Expenses"
            value={`$${expenseStats.totalAmount.toFixed(2)}`}
            icon={TrendingDown}
            variant="destructive"
            description="All time"
          />
          <StatCard
            title="Total Tasks"
            value={taskStats.total}
            icon={ListTodo}
            variant="default"
          />
          <StatCard
            title="Completed Tasks"
            value={taskStats.completed}
            icon={CheckCircle2}
            variant="success"
            trend={taskStats.total > 0 ? `${Math.round((taskStats.completed / taskStats.total) * 100)}% completion rate` : undefined}
          />
          <StatCard
            title="Pending Tasks"
            value={taskStats.pending}
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="In Progress"
            value={taskStats.inProgress}
            icon={ListTodo}
            variant="default"
          />
          <StatCard
            title="Total Expense Records"
            value={expenseStats.totalExpenses}
            icon={Receipt}
            variant="default"
          />
        </div>

        {/* Analytics Charts */}
        {(expensesByCategoryData.length > 0 || taskStats.total > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 animate-fade-in">
            {/* Expenses by Category */}
            {expensesByCategoryData.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Expenses by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      value: {
                        label: "Percentage",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={expensesByCategoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => value > 0 ? `${name}: ${value}%` : ''}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {expensesByCategoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            )}

            {/* Tasks by Status */}
            {taskStats.total > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Tasks by Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      count: {
                        label: "Tasks",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={tasksByStatusData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="status" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Recent Expenses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Receipt className="h-5 w-5 mr-2 text-primary" />
                Recent Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              {expenses.length > 0 ? (
                <div className="space-y-4">
                  {expenses.map((expense) => (
                    <div key={expense._id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{expense.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-600 capitalize">{expense.category}</span>
                          <span className="text-xs text-gray-600">•</span>
                          <span className="text-xs text-gray-600">
                            {new Date(expense.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <p className="text-lg font-bold text-destructive">-${expense.amount.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No expenses yet</p>
              )}
            </CardContent>
          </Card>

          {/* Recent Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                Recent Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              {tasks.length > 0 ? (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task._id} className="flex items-start justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{task.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            task.status === 'completed' ? 'bg-accent/10 text-accent' :
                            task.status === 'in-progress' ? 'bg-info/10 text-info' :
                            'bg-warning/10 text-warning'
                          }`}>
                            {task.status}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            task.priority === 'high' ? 'bg-destructive/10 text-destructive' :
                            task.priority === 'medium' ? 'bg-warning/10 text-warning' :
                            'bg-muted text-muted-foreground'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                      </div>
                      {task.dueDate && (
                        <span className="text-xs text-gray-600 whitespace-nowrap ml-2">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No tasks yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
