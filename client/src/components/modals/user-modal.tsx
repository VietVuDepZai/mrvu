import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { User } from "@shared/schema";

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: User | null;
}

export default function UserModal({ isOpen, onClose, user }: UserModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    positionId: "",
    regionId: "",
    isActive: true,
  });

  const { data: positions = [] } = useQuery({
    queryKey: ["/api/positions"],
    queryFn: api.getPositions,
  });

  const { data: regions = [] } = useQuery({
    queryKey: ["/api/regions"],
    queryFn: api.getRegions,
  });

  const createUserMutation = useMutation({
    mutationFn: api.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Thành công",
        description: "Tài khoản đã được tạo thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Tạo tài khoản thất bại",
        variant: "destructive",
      });
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => api.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      toast({
        title: "Thành công",
        description: "Cập nhật tài khoản thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Cập nhật tài khoản thất bại",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        password: "",
        positionId: user.positionId || "",
        regionId: user.regionId || "",
        isActive: user.isActive,
      });
    } else {
      setFormData({
        username: "",
        password: "",
        positionId: "",
        regionId: "",
        isActive: true,
      });
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSend = user && !formData.password 
      ? { ...formData, password: undefined } 
      : formData;

    if (user) {
      updateUserMutation.mutate({ id: user.id, data: dataToSend });
    } else {
      createUserMutation.mutate(dataToSend);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{user ? "Chỉnh sửa người dùng" : "Tạo người dùng mới"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Tên đăng nhập</Label>
            <Input
              id="username"
              value={formData.username}
              onChange={(e) => handleInputChange("username", e.target.value)}
              placeholder="Nhập tên đăng nhập"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">
              Mật khẩu {user && "(để trống nếu không muốn thay đổi)"}
            </Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              placeholder="Nhập mật khẩu"
              required={!user}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="position">Chức vụ</Label>
            <Select
              value={formData.positionId}
              onValueChange={(value) => handleInputChange("positionId", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn chức vụ" />
              </SelectTrigger>
              <SelectContent>
                {positions.map((position: any) => (
                  <SelectItem key={position.id} value={position.id}>
                    {position.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="region">Khu vực</Label>
            <Select
              value={formData.regionId}
              onValueChange={(value) => handleInputChange("regionId", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn khu vực" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region: any) => (
                  <SelectItem key={region.id} value={region.id}>
                    {region.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => handleInputChange("isActive", checked)}
            />
            <Label htmlFor="isActive">Kích hoạt tài khoản</Label>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={createUserMutation.isPending || updateUserMutation.isPending}
            >
              {user ? "Cập nhật" : "Tạo mới"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
