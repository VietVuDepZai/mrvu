import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import OrdersTable from "@/components/tables/orders-table";
import OrderModal from "@/components/modals/order-modal";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["/api/orders"],
    queryFn: api.getOrders,
  });

  const deleteOrderMutation = useMutation({
    mutationFn: api.deleteOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Thành công",
        description: "Đã xóa đơn hàng thành công",
      });
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể xóa đơn hàng",
        variant: "destructive",
      });
    },
  });

  const filteredOrders = orders.filter((order: any) =>
    order.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.productCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa đơn hàng này không?")) {
      deleteOrderMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng</h1>
          <p className="text-gray-600">Quản lý đơn đặt hàng của khách và theo dõi tiến độ</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Thêm đơn hàng</span>
        </Button>
      </div>

      {/* Tìm kiếm và bộ lọc */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Tìm đơn hàng theo mã, trạng thái hoặc sản phẩm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tất cả trạng thái</option>
                <option>Chờ xử lý</option>
                <option>Đang thực hiện</option>
                <option>Hoàn thành</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tất cả chi nhánh</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bảng đơn hàng */}
      <Card>
        <CardHeader>
          <CardTitle>Tất cả đơn hàng ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center">Đang tải đơn hàng...</div>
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

      {/* Modal tạo / chỉnh sửa đơn hàng */}
      <OrderModal
        isOpen={isCreateModalOpen || !!editingOrder}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingOrder(null);
        }}
        order={editingOrder}
      />
    </div>
  );
}
