import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Branch } from "@shared/schema";

interface BranchModalProps {
  isOpen: boolean;
  onClose: () => void;
  branch?: Branch | null;
}

export default function BranchModal({
  isOpen,
  onClose,
  branch,
}: BranchModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    regionId: "",
  });

  const { data: regions = [] } = useQuery({
    queryKey: ["/api/regions"],
    enabled: isOpen,
  });

  // Tạo chi nhánh
  const createBranchMutation = useMutation({
    mutationFn: api.createBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Thành công",
        description: "Tạo chi nhánh thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể tạo chi nhánh",
        variant: "destructive",
      });
    },
  });

  // Cập nhật chi nhánh
  const updateBranchMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      api.updateBranch(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Thành công",
        description: "Cập nhật chi nhánh thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể cập nhật chi nhánh",
        variant: "destructive",
      });
    },
  });

  // Đổ dữ liệu vào form nếu có chi nhánh đang chỉnh sửa
  useEffect(() => {
    if (branch) {
      setFormData({
        name: branch.name,
        regionId: branch.regionId,
      });
    } else {
      setFormData({
        name: "",
        regionId: "",
      });
    }
  }, [branch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (branch) {
      updateBranchMutation.mutate({ id: branch.id, data: formData });
    } else {
      createBranchMutation.mutate(formData);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {branch ? "Chỉnh sửa chi nhánh" : "Tạo chi nhánh mới"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Tên chi nhánh</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Nhập tên chi nhánh"
              required
            />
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

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={
                createBranchMutation.isPending || updateBranchMutation.isPending
              }
            >
              {branch ? "Cập nhật" : "Tạo mới"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
