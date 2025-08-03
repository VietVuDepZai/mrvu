import { useQuery } from "@tanstack/react-query";
import StatsCard from "@/components/stats-card";
import OrdersTable from "@/components/tables/orders-table";
import { api } from "@/lib/api";
import {
  ShoppingCart,
  Users,
  Clock,
  Wrench,
  ArrowUp,
  Plus,
  UserPlus,
  ListTodo,
  ChartBar,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/stats"],
    queryFn: api.getStats,
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    queryFn: api.getOrders,
  });

  const { data: assignments, isLoading: assignmentsLoading } = useQuery({
    queryKey: ["/api/assignments"],
    queryFn: api.getAssignments,
  });

  if (statsLoading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  const recentOrders = orders?.slice(0, 5) || [];
  const todayAssignments = assignments?.slice(0, 3) || [];

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Orders"
          value={stats?.totalOrders || 0}
          description="+12% from last month"
          icon={ShoppingCart}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        
        <StatsCard
          title="Active Customers"
          value={stats?.activeCustomers || 0}
          description="+8% from last month"
          icon={Users}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        
        <StatsCard
          title="Pending Orders"
          value={stats?.pendingOrders || 0}
          description="Needs attention"
          icon={Clock}
          iconColor="text-orange-600"
          iconBg="bg-orange-100"
        />
        
        <StatsCard
          title="Active Technicians"
          value={stats?.activeTechnicians || 0}
          description="Currently assigned"
          icon={Wrench}
          iconColor="text-gray-600"
          iconBg="bg-gray-100"
        />
      </div>

      {/* Recent Orders and Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <div className="flex items-center space-x-2">
                  <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>All Status</option>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <Button variant="link" className="text-primary">View All</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {ordersLoading ? (
                <div className="p-6">
                  <Skeleton className="h-64" />
                </div>
              ) : (
                <OrdersTable orders={recentOrders} showActions />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions and Today's Assignments */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-between p-3 h-auto border-gray-200 hover:border-blue-600 hover:bg-blue-50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Plus className="text-blue-600 text-sm" />
                  </div>
                  <span className="text-sm font-medium">New Order</span>
                </div>
                <span className="text-gray-400">→</span>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-between p-3 h-auto border-gray-200 hover:border-green-600 hover:bg-green-50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <UserPlus className="text-green-600 text-sm" />
                  </div>
                  <span className="text-sm font-medium">Add Customer</span>
                </div>
                <span className="text-gray-400">→</span>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-between p-3 h-auto border-gray-200 hover:border-orange-600 hover:bg-orange-50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <ListTodo className="text-orange-600 text-sm" />
                  </div>
                  <span className="text-sm font-medium">Assign Work</span>
                </div>
                <span className="text-gray-400">→</span>
              </Button>

              <Button
                variant="outline"
                className="w-full justify-between p-3 h-auto border-gray-200 hover:border-gray-600 hover:bg-gray-50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <ChartBar className="text-gray-600 text-sm" />
                  </div>
                  <span className="text-sm font-medium">Generate Report</span>
                </div>
                <span className="text-gray-400">→</span>
              </Button>
            </CardContent>
          </Card>

          {/* Today's Assignments */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Assignments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {assignmentsLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : todayAssignments.length === 0 ? (
                <p className="text-gray-500 text-sm">No assignments for today</p>
              ) : (
                todayAssignments.map((assignment: any, index: number) => (
                  <div key={assignment.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="text-blue-600 text-sm" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">Technician {index + 1}</p>
                      <p className="text-xs text-gray-500">Assignment {assignment.date}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                      <span className="text-xs text-gray-500">Available</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
