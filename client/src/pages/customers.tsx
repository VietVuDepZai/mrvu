import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import CustomersTable from "@/components/tables/customers-table";
import CustomerModal from "@/components/modals/customer-modal";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Customers() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const { data: customers = [], isLoading } = useQuery({
    queryKey: ["/api/customers"],
    queryFn: api.getCustomers,
  });

  const deleteCustomerMutation = useMutation({
    mutationFn: api.deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Thành công",
        description: "Xoá khách hàng thành công",
      });
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể xoá khách hàng",
        variant: "destructive",
      });
    },
  });

  const filteredCustomers = customers.filter((customer: any) =>
    customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xoá khách hàng này không?")) {
      deleteCustomerMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề & Nút thêm khách hàng */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Khách hàng</h1>
          <p className="text-gray-600">
            Quản lý danh sách và thông tin liên hệ của khách hàng
          </p>
        </div>
        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm khách hàng</span>
        </Button>
      </div>

      {/* Tìm kiếm & Bộ lọc */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Tìm theo tên, số điện thoại hoặc địa chỉ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tất cả trạng thái</option>
                <option>Đang hoạt động</option>
                <option>Ngưng hoạt động</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bảng khách hàng */}
      <Card>
        <CardHeader>
          <CardTitle>Tất cả khách hàng ({filteredCustomers.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center">Đang tải danh sách khách hàng...</div>
          ) : (
            <CustomersTable
              customers={filteredCustomers}
              onEdit={setEditingCustomer}
              onDelete={handleDelete}
            />
          )}
        </CardContent>
      </Card>

      {/* Modal tạo / chỉnh sửa khách hàng */}
      <CustomerModal
        isOpen={isCreateModalOpen || !!editingCustomer}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingCustomer(null);
        }}
        customer={editingCustomer}
      />
    </div>
  );
}
