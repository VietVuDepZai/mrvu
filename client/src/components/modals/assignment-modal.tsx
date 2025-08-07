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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { TechnicianAssignment } from "@shared/schema";

interface AssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignment?: TechnicianAssignment | null;
}

export default function AssignmentModal({
  isOpen,
  onClose,
  assignment,
}: AssignmentModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    date: "",
    technicianId: "",
    overtime: false,
    travel: false,
    workTypeIds: [] as string[],
  });

  const { data: users = [] } = useQuery({
    queryKey: ["/api/users"],
    queryFn: api.getUsers,
  });

  const { data: workTypes = [] } = useQuery({
    queryKey: ["/api/work-types"],
    queryFn: api.getWorkTypes,
  });

  // Lọc danh sách người dùng chỉ lấy kỹ thuật viên đang hoạt động
  const technicians = users.filter((user: any) => user.isActive);

  // Tạo mới phân công
  const createAssignmentMutation = useMutation({
    mutationFn: api.createAssignment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assignments"] });
      toast({
        title: "Thành công",
        description: "Tạo phân công thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể tạo phân công",
        variant: "destructive",
      });
    },
  });

  // Cập nhật phân công đã có
  const updateAssignmentMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      api.updateAssignment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assignments"] });
      toast({
        title: "Thành công",
        description: "Cập nhật phân công thành công",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Không thể cập nhật phân công",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (assignment) {
      setFormData({
        date: assignment.date,
        technicianId: assignment.technicianId,
        overtime: assignment.overtime,
        travel: assignment.travel,
        workTypeIds: [], // Cần lấy thêm loại công việc liên quan nếu có
      });
    } else {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        technicianId: "",
        overtime: false,
        travel: false,
        workTypeIds: [],
      });
    }
  }, [assignment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const assignmentData = {
      date: formData.date,
      technicianId: formData.technicianId,
      overtime: formData.overtime,
      travel: formData.travel,
    };

    if (assignment) {
      updateAssignmentMutation.mutate({ id: assignment.id, data: assignmentData });
    } else {
      createAssignmentMutation.mutate(assignmentData);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleWorkTypeChange = (workTypeId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      workTypeIds: checked
        ? [...prev.workTypeIds, workTypeId]
        : prev.workTypeIds.filter((id) => id !== workTypeId),
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {assignment ? "Chỉnh sửa phân công" : "Tạo phân công mới"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <Label htmlFor="technician">Kỹ thuật viên</Label>
            <Select
              value={formData.technicianId}
              onValueChange={(value) => handleInputChange("technicianId", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn kỹ thuật viên" />
              </SelectTrigger>
              <SelectContent>
                {technicians.map((technician: any) => (
                  <SelectItem key={technician.id} value={technician.id}>
                    {technician.username}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Loại công việc</Label>
            <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
              {workTypes.map((workType: any) => (
                <div key={workType.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={workType.id}
                    checked={formData.workTypeIds.includes(workType.id)}
                    onCheckedChange={(checked) =>
                      handleWorkTypeChange(workType.id, checked as boolean)
                    }
                  />
                  <Label htmlFor={workType.id} className="text-sm font-normal">
                    {workType.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Switch
                id="overtime"
                checked={formData.overtime}
                onCheckedChange={(checked) => handleInputChange("overtime", checked)}
              />
              <Label htmlFor="overtime">Làm ngoài giờ</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="travel"
                checked={formData.travel}
                onCheckedChange={(checked) => handleInputChange("travel", checked)}
              />
              <Label htmlFor="travel">Yêu cầu di chuyển</Label>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={
                createAssignmentMutation.isPending || updateAssignmentMutation.isPending
              }
            >
              {assignment ? "Cập nhật" : "Tạo mới"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
