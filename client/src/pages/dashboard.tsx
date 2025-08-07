import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import StatsCard from "@/components/stats-card";
import OrdersTable from "@/components/tables/orders-table";
import { api } from "@/lib/api";
import {
  ShoppingCart,
  Users,
  Clock,
  Wrench,
  Plus,
  UserPlus,
  ListTodo,
  ChartBar,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import OrderModal from "@/components/modals/order-modal";

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState("Tất cả trạng thái");
  const [editingOrder, setEditingOrder] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/stats"],
    queryFn: api.getStats,
  });

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    queryFn: api.getOrders,
  });
  const orders = ordersData || [];

  const { data: assignmentsData, isLoading: assignmentsLoading } = useQuery({
    queryKey: ["/api/assignments"],
    queryFn: api.getAssignments,
  });
  const assignments = assignmentsData || [];

  const recentOrders = orders.slice(0, 5);
  const todayAssignments = assignments.slice(0, 3);

  const filteredOrders =
    statusFilter === "Tất cả trạng thái"
      ? recentOrders
      : recentOrders.filter((order: any) => order.status === statusFilter);

  const handleDelete = (orderId: string) => {
    console.log("Xoá đơn hàng:", orderId);
    // TODO: Thêm gọi API xóa nếu cần
  };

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

  return (
    <div className="space-y-8">
      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Tổng đơn hàng"
          value={stats?.totalOrders || 0}
          description="+12% so với tháng trước"
          icon={ShoppingCart}
          iconColor="text-blue-600"
          iconBg="bg-blue-100"
        />
        <StatsCard
          title="Khách hàng hoạt động"
          value={stats?.activeCustomers || 0}
          description="+8% so với tháng trước"
          icon={Users}
          iconColor="text-green-600"
          iconBg="bg-green-100"
        />
        <StatsCard
          title="Đơn hàng chờ xử lý"
          value={stats?.pendingOrders || 0}
          description="Cần xử lý"
          icon={Clock}
          iconColor="text-orange-600"
          iconBg="bg-orange-100"
        />
        <StatsCard
          title="Kỹ thuật viên đang làm"
          value={stats?.activeTechnicians || 0}
          description="Đang nhận việc"
          icon={Wrench}
          iconColor="text-gray-600"
          iconBg="bg-gray-100"
        />
      </div>

      {/* Đơn hàng gần đây và hành động nhanh */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Đơn hàng gần đây</CardTitle>
                <div className="flex items-center space-x-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option>Tất cả trạng thái</option>
                    <option>Đang chờ</option>
                    <option>Đang xử lý</option>
                    <option>Hoàn tất</option>
                  </select>
                  <Button variant="link" className="text-primary">
                    Xem tất cả
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {ordersLoading ? (
                <div className="p-6">
                  <Skeleton className="h-64" />
                </div>
              ) : (
                <OrdersTable
                  orders={filteredOrders}
                  showActions
                  onEdit={setEditingOrder}
                  onDelete={handleDelete}
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Hành động nhanh & phân công hôm nay */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hành động nhanh</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Plus, label: "Tạo đơn mới", color: "blue" },
                { icon: UserPlus, label: "Thêm khách hàng", color: "green" },
                { icon: ListTodo, label: "Phân công công việc", color: "orange" },
                { icon: ChartBar, label: "Tạo báo cáo", color: "gray" },
              ].map((action, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className={`w-full justify-between p-3 h-auto border-gray-200 hover:border-${action.color}-600 hover:bg-${action.color}-50`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 bg-${action.color}-100 rounded-lg flex items-center justify-center`}
                    >
                      <action.icon className={`text-${action.color}-600 text-sm`} />
                    </div>
                    <span className="text-sm font-medium">{action.label}</span>
                  </div>
                  <span className="text-gray-400">→</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Phân công hôm nay */}
          <Card>
            <CardHeader>
              <CardTitle>Phân công hôm nay</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {assignmentsLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : todayAssignments.length === 0 ? (
                <p className="text-gray-500 text-sm">Không có phân công hôm nay</p>
              ) : (
                todayAssignments.map((assignment: any, index: number) => (
                  <div
                    key={assignment.id}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="text-blue-600 text-sm" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        Kỹ thuật viên {index + 1}
                      </p>
                      <p className="text-xs text-gray-500">Ngày: {assignment.date}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                      <span className="text-xs text-gray-500">Sẵn sàng</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
           {/* Create/Edit Modal */}
                <OrderModal
                  isOpen={isCreateModalOpen || !!editingOrder}
                  onClose={() => {
                    setIsCreateModalOpen(false);
                    setEditingOrder(null);
                  }}
                  order={editingOrder}
                />
        </div>
      </div>
    </div>
  );
}
