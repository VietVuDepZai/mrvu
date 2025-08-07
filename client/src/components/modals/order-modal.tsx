import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Order } from "@shared/schema";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  order?: Order | null;
}

export default function OrderModal({ isOpen, onClose, order }: OrderModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    code: "",
    branchId: "",
    date: "",
    status: "Pending",
    workContent: "",
    workTime: "",
    saleId: "",
    technicianId: "",
    customerId: "",
    phone: "",
    address: "",
    productCode: "",
    quantity: 1,
    note: "",
    warehouseLink: "",
    warehousePlace: "",
    option: "",
    paymentMethod: "",
  });

  const { data: customers = [] } = useQuery({
    queryKey: ["/api/customers"],
    queryFn: api.getCustomers,
  });

  const { data: users = [] } = useQuery({
    queryKey: ["/api/users"],
    queryFn: api.getUsers,
  });

  const { data: branches = [] } = useQuery({
    queryKey: ["/api/branches"],
    queryFn: api.getBranches,
  });

  const createOrderMutation = useMutation({
    mutationFn: api.createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Thành công",
        description: "Tạo đơn hàng thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể tạo đơn hàng",
        variant: "destructive",
      });
    },
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => api.updateOrder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Thành công",
        description: "Cập nhật đơn hàng thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể cập nhật đơn hàng",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (order) {
      setFormData({
        code: order.code,
        branchId: order.branchId || "",
        date: order.date,
        status: order.status,
        workContent: order.workContent,
        workTime: order.workTime || "",
        saleId: order.saleId || "",
        technicianId: order.technicianId || "",
        customerId: order.customerId || "",
        phone: order.phone,
        address: order.address,
        productCode: order.productCode,
        quantity: order.quantity,
        note: order.note || "",
        warehouseLink: order.warehouseLink || "",
        warehousePlace: order.warehousePlace || "",
        option: order.option || "",
        paymentMethod: order.paymentMethod,
      });
    } else {
      setFormData({
        code: "",
        branchId: "",
        date: new Date().toISOString().split('T')[0],
        status: "Pending",
        workContent: "",
        workTime: "",
        saleId: "",
        technicianId: "",
        customerId: "",
        phone: "",
        address: "",
        productCode: "",
        quantity: 1,
        note: "",
        warehouseLink: "",
        warehousePlace: "",
        option: "",
        paymentMethod: "",
      });
    }
  }, [order]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (order) {
      updateOrderMutation.mutate({ id: order.id, data: formData });
    } else {
      createOrderMutation.mutate(formData);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{order ? "Chỉnh sửa đơn hàng" : "Tạo đơn hàng mới"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="code">Mã đơn hàng</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                placeholder="ORD-2024-XXX"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Chi nhánh</Label>
              <Select value={formData.branchId} onValueChange={(value) => handleInputChange("branchId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn chi nhánh" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch: any) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="customer">Khách hàng</Label>
              <Select value={formData.customerId} onValueChange={(value) => handleInputChange("customerId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn khách hàng" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((customer: any) => (
                    <SelectItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Ngày</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sale">Nhân viên bán hàng</Label>
              <Select value={formData.saleId} onValueChange={(value) => handleInputChange("saleId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn nhân viên" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user: any) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.username}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="technician">Kỹ thuật viên</Label>
              <Select value={formData.technicianId} onValueChange={(value) => handleInputChange("technicianId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn kỹ thuật viên" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user: any) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.username}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="productCode">Mã sản phẩm</Label>
              <Input
                id="productCode"
                value={formData.productCode}
                onChange={(e) => handleInputChange("productCode", e.target.value)}
                placeholder="PRD-001"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Số lượng</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => handleInputChange("quantity", parseInt(e.target.value))}
                min="1"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+84 123 456 789"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentMethod">Phương thức thanh toán</Label>
              <Select value={formData.paymentMethod} onValueChange={(value) => handleInputChange("paymentMethod", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn phương thức thanh toán" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Tiền mặt</SelectItem>
                  <SelectItem value="credit_card">Thẻ tín dụng</SelectItem>
                  <SelectItem value="bank_transfer">Chuyển khoản</SelectItem>
                  <SelectItem value="check">Séc</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Địa chỉ</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Nhập địa chỉ đầy đủ..."
                rows={2}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="workContent">Nội dung công việc</Label>
              <Textarea
                id="workContent"
                value={formData.workContent}
                onChange={(e) => handleInputChange("workContent", e.target.value)}
                placeholder="Mô tả công việc cần thực hiện..."
                rows={3}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="workTime">Thời gian làm việc</Label>
                <Input
                  id="workTime"
                  value={formData.workTime}
                  onChange={(e) => handleInputChange("workTime", e.target.value)}
                  placeholder="VD: 2-4 giờ"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="warehousePlace">Vị trí kho</Label>
                <Input
                  id="warehousePlace"
                  value={formData.warehousePlace}
                  onChange={(e) => handleInputChange("warehousePlace", e.target.value)}
                  placeholder="Vị trí kho hàng"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="warehouseLink">Liên kết kho</Label>
              <Input
                id="warehouseLink"
                type="url"
                value={formData.warehouseLink}
                onChange={(e) => handleInputChange("warehouseLink", e.target.value)}
                placeholder="https://..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Ghi chú thêm</Label>
              <Textarea
                id="note"
                value={formData.note}
                onChange={(e) => handleInputChange("note", e.target.value)}
                placeholder="Ghi chú thêm nếu có..."
                rows={3}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button 
              type="submit" 
              disabled={createOrderMutation.isPending || updateOrderMutation.isPending}
            >
              {order ? "Cập nhật đơn hàng" : "Tạo đơn hàng"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
