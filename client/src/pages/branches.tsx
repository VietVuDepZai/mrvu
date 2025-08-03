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

export default function Branches() {
  const [isCreateBranchModalOpen, setIsCreateBranchModalOpen] = useState(false);
  const [isCreateRegionModalOpen, setIsCreateRegionModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<any>(null);
  const [editingRegion, setEditingRegion] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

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

  const deleteBranchMutation = useMutation({
    mutationFn: api.deleteBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Success",
        description: "Branch deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete branch",
        variant: "destructive",
      });
    },
  });

  const deleteRegionMutation = useMutation({
    mutationFn: api.deleteRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/regions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/branches"] });
      toast({
        title: "Success",
        description: "Region deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete region",
        variant: "destructive",
      });
    },
  });

  const filteredBranches = branches.filter((branch: any) =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRegions = regions.filter((region: any) =>
    region.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteBranch = (id: string) => {
    if (confirm("Are you sure you want to delete this branch?")) {
      deleteBranchMutation.mutate(id);
    }
  };

  const handleDeleteRegion = (id: string) => {
    if (confirm("Are you sure you want to delete this region?")) {
      deleteRegionMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Branches & Regions</h1>
          <p className="text-gray-600">Manage organizational structure, regions, branches, and system settings</p>
        </div>
      </div>

      <Tabs defaultValue="branches" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="branches">Branches</TabsTrigger>
          <TabsTrigger value="regions">Regions</TabsTrigger>
          <TabsTrigger value="positions">Positions</TabsTrigger>
          <TabsTrigger value="work-types">Work Types</TabsTrigger>
        </TabsList>

        {/* Branches Tab */}
        <TabsContent value="branches" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search branches..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsCreateBranchModalOpen(true)} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Branch</span>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="w-5 h-5" />
                <span>All Branches ({filteredBranches.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {branchesLoading ? (
                <div className="p-6 text-center">Loading branches...</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Branch Name</TableHead>
                        <TableHead>Region</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBranches.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                            No branches found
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

        {/* Regions Tab */}
        <TabsContent value="regions" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search regions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsCreateRegionModalOpen(true)} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Region</span>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>All Regions ({filteredRegions.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {regionsLoading ? (
                <div className="p-6 text-center">Loading regions...</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Region Name</TableHead>
                        <TableHead>Branches Count</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRegions.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                            No regions found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredRegions.map((region: any) => {
                          const branchCount = branches.filter((b: any) => b.regionId === region.id).length;
                          return (
                            <TableRow key={region.id} className="hover:bg-gray-50">
                              <TableCell className="font-medium">{region.name}</TableCell>
                              <TableCell>{branchCount} branches</TableCell>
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

        {/* Positions Tab */}
        <TabsContent value="positions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Positions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Position Name</TableHead>
                      <TableHead>Code</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {positions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                          No positions found
                        </TableCell>
                      </TableRow>
                    ) : (
                      positions.map((position: any) => (
                        <TableRow key={position.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium">{position.name}</TableCell>
                          <TableCell>{position.code}</TableCell>
                          <TableCell className="text-gray-500">
                            {position.code === 0 && "System Administrator"}
                            {position.code === 1 && "Group Administrator"}
                            {position.code === 2 && "Manager"}
                            {position.code >= 3 && "Technician/Staff Role"}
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

        {/* Work Types Tab */}
        <TabsContent value="work-types" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Work Types</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Work Type Name</TableHead>
                      <TableHead>Assignments</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {workTypes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center py-8 text-gray-500">
                          No work types found
                        </TableCell>
                      </TableRow>
                    ) : (
                      workTypes.map((workType: any) => (
                        <TableRow key={workType.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium">{workType.name}</TableCell>
                          <TableCell className="text-gray-500">Used in assignments</TableCell>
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

      {/* Modals */}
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
