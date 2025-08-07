// Import các thư viện cần thiết từ React, react-query, các UI component và API
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Edit, Trash2, Building, MapPin } from "lucide-react";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import BranchModal from "@/components/modals/branch-modal";
import RegionModal from "@/components/modals/region-modal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Component chính quản lý chi nhánh và khu vực
export default function Branches() {
  // Trạng thái cho modal tạo/sửa chi nhánh, khu vực
  const [isCreateBranchModalOpen, setIsCreateBranchModalOpen] = useState(false);
  const [isCreateRegionModalOpen, setIsCreateRegionModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<any>(null);
  const [editingRegion, setEditingRegion] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Truy vấn dữ liệu từ server
  const { data: branches = [], isLoading: branchesLoading } = useQuery({
    queryKey: ["/api/branches"],
    queryFn: api.getBranches,
  });

  const { data: regions = [], isLoading: regionsLoading } = useQuery({
    queryKey: ["/api/regions"],
    queryFn: api.getRegions,
  });

  const { data: positions = [] } = useQuery({
    queryKey: ["/api/positions"],
    queryFn: api.getPositions,
  });

  const { data: workTypes = [] } = useQuery({
    queryKey: ["/api/work-types"],
    queryFn: api.getWorkTypes,
  });

  // Xử lý xóa chi nhánh
  const deleteBranchMutation = useMutation({
    mutationFn: api.deleteBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Thành công",
        description: "Chi nhánh đã được xóa.",
      });
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Xóa chi nhánh thất bại.",
        variant: "destructive",
      });
    },
  });

  // Xử lý xóa khu vực
  const deleteRegionMutation = useMutation({
    mutationFn: api.deleteRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/regions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Thành công",
        description: "Khu vực đã được xóa.",
      });
    },
    onError: () => {
      toast({
        title: "Lỗi",
        description: "Xóa khu vực thất bại.",
        variant: "destructive",
      });
    },
  });

  // Lọc chi nhánh theo từ khóa
  const filteredBranches = branches.filter((branch: any) =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Lọc khu vực theo từ khóa
  const filteredRegions = regions.filter((region: any) =>
    region.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Hành động xóa chi nhánh
  const handleDeleteBranch = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa chi nhánh này?")) {
      deleteBranchMutation.mutate(id);
    }
  };

  // Hành động xóa khu vực
  const handleDeleteRegion = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa khu vực này?")) {
      deleteRegionMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Chi nhánh & Khu vực</h1>
          <p className="text-gray-600">Quản lý cấu trúc tổ chức, khu vực, chi nhánh và cài đặt hệ thống</p>
        </div>
      </div>

      {/* Tabs điều hướng */}
      <Tabs defaultValue="branches" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="branches">Chi nhánh</TabsTrigger>
          <TabsTrigger value="regions">Khu vực</TabsTrigger>
          <TabsTrigger value="positions">Chức danh</TabsTrigger>
          <TabsTrigger value="work-types">Loại công việc</TabsTrigger>
        </TabsList>

        {/* Tab Chi nhánh */}
        <TabsContent value="branches" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Tìm kiếm chi nhánh..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsCreateBranchModalOpen(true)} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Chi nhánh mới</span>
            </Button>
          </div>

          {/* Danh sách chi nhánh */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="w-5 h-5" />
                <span>Tất cả chi nhánh ({filteredBranches.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {branchesLoading ? (
                <div className="p-6 text-center">Đang tải chi nhánh...</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Tên chi nhánh</TableHead>
                        <TableHead>Khu vực</TableHead>
                        <TableHead>Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBranches.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                            Không tìm thấy chi nhánh
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredBranches.map((branch: any) => (
                          <TableRow key={branch.id} className="hover:bg-gray-50">
                            <TableCell className="font-medium">{branch.name}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{branch.regionId}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Button variant="ghost" size="sm" onClick={() => setEditingBranch(branch)}>
                                  <Edit className="w-4 h-4 text-blue-600" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteBranch(branch.id)}>
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Khu vực */}
        <TabsContent value="regions" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Tìm kiếm khu vực..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsCreateRegionModalOpen(true)} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Khu vực mới</span>
            </Button>
          </div>

          {/* Danh sách khu vực */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Tất cả khu vực ({filteredRegions.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {regionsLoading ? (
                <div className="p-6 text-center">Đang tải khu vực...</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Tên khu vực</TableHead>
                        <TableHead>Số chi nhánh</TableHead>
                        <TableHead>Hành động</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRegions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                            Không tìm thấy khu vực
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredRegions.map((region: any) => {
                          const branchCount = branches.filter((b: any) => b.regionId === region.id).length;
                          return (
                            <TableRow key={region.id} className="hover:bg-gray-50">
                              <TableCell className="font-medium">{region.name}</TableCell>
                              <TableCell>{branchCount} chi nhánh</TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm" onClick={() => setEditingRegion(region)}>
                                    <Edit className="w-4 h-4 text-blue-600" />
                                  </Button>
                                  <Button variant="ghost" size="sm" onClick={() => handleDeleteRegion(region.id)}>
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Chức danh */}
        <TabsContent value="positions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Chức danh hệ thống</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Tên chức danh</TableHead>
                      <TableHead>Mã</TableHead>
                      <TableHead>Mô tả</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {positions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                          Không có chức danh nào
                        </TableCell>
                      </TableRow>
                    ) : (
                      positions.map((position: any) => (
                        <TableRow key={position.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium">{position.name}</TableCell>
                          <TableCell>{position.code}</TableCell>
                          <TableCell className="text-gray-500">
                            {position.code === 0 && "Quản trị viên hệ thống"}
                            {position.code === 1 && "Quản trị nhóm"}
                            {position.code === 2 && "Quản lý khu vực"}
                            {position.code >= 3 && "Nhân viên kỹ thuật hoặc vai trò khác"}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Loại công việc */}
        <TabsContent value="work-types" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Loại công việc</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Tên công việc</TableHead>
                      <TableHead>Ghi chú</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {workTypes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                          Không có loại công việc nào
                        </TableCell>
                      </TableRow>
                    ) : (
                      workTypes.map((workType: any) => (
                        <TableRow key={workType.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium">{workType.name}</TableCell>
                          <TableCell className="text-gray-500">Được dùng trong phân công</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Các modal tạo/sửa */}
      <BranchModal
        isOpen={isCreateBranchModalOpen || !!editingBranch}
        onClose={() => {
          setIsCreateBranchModalOpen(false);
          setEditingBranch(null);
        }}
        branch={editingBranch}
      />

      <RegionModal
        isOpen={isCreateRegionModalOpen || !!editingRegion}
        onClose={() => {
          setIsCreateRegionModalOpen(false);
          setEditingRegion(null);
        }}
        region={editingRegion}
      />
    </div>
  );
}
