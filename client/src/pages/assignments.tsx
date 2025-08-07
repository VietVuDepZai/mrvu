import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import AssignmentsTable from "@/components/tables/assignments-table";
import AssignmentModal from "@/components/modals/assignment-modal";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function PhanCongCongViec() {
  const [moModalTaoMoi, setMoModalTaoMoi] = useState(false);
  const [phanCongDangChinhSua, setPhanCongDangChinhSua] = useState<any>(null);
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
  const { toast } = useToast();

  const { data: danhSachPhanCong = [], isLoading } = useQuery({
    queryKey: ["/api/assignments"],
    queryFn: api.getAssignments,
  });

  const xoaPhanCongMutation = useMutation({
    mutationFn: api.deleteAssignment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assignments"] });
      toast({
        title: "Thành công",
        description: "Đã xoá phân công công việc.",
      });
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Xoá phân công thất bại.",
        variant: "destructive",
      });
    },
  });

  // Lọc danh sách theo từ khoá (tìm trong ngày, kỹ thuật viên, khách hàng, chi nhánh)
  const danhSachLoc = danhSachPhanCong.filter((phanCong: any) => {
    const keyword = tuKhoaTimKiem.toLowerCase();

    return (
      phanCong.date?.toLowerCase().includes(keyword) ||
      phanCong.technician?.name?.toLowerCase().includes(keyword) ||
      phanCong.customer?.name?.toLowerCase().includes(keyword) ||
      phanCong.branch?.name?.toLowerCase().includes(keyword)
    );
  });

  const handleXoaPhanCong = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xoá phân công này không?")) {
      xoaPhanCongMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề trang */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Phân Công Công Việc</h1>
          <p className="text-gray-600">Quản lý và lập lịch công việc cho kỹ thuật viên</p>
        </div>
        <Button onClick={() => setMoModalTaoMoi(true)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Phân công mới</span>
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
                placeholder="Tìm theo ngày, kỹ thuật viên, khách hàng hoặc chi nhánh..."
                value={tuKhoaTimKiem}
                onChange={(e) => setTuKhoaTimKiem(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Tất cả kỹ thuật viên</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bảng phân công */}
      <Card>
        <CardHeader>
          <CardTitle>Tất cả phân công ({danhSachLoc.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center">Đang tải dữ liệu...</div>
          ) : (
            <AssignmentsTable
              assignments={danhSachLoc}
              onEdit={setPhanCongDangChinhSua}
              onDelete={handleXoaPhanCong}
            />
          )}
        </CardContent>
      </Card>

      {/* Modal tạo / chỉnh sửa */}
      <AssignmentModal
        isOpen={moModalTaoMoi || !!phanCongDangChinhSua}
        onClose={() => {
          setMoModalTaoMoi(false);
          setPhanCongDangChinhSua(null);
        }}
        assignment={phanCongDangChinhSua}
      />
    </div>
  );
}
