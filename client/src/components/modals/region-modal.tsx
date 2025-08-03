import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Region } from "@shared/schema";

interface RegionModalProps {
  isOpen: boolean;
  onClose: () => void;
  region?: Region | null;
}

export default function RegionModal({ isOpen, onClose, region }: RegionModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
  });

  const createRegionMutation = useMutation({
    mutationFn: api.createRegion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/regions"] });
      toast({
        title: "Success",
        description: "Region created successfully",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create region",
        variant: "destructive",
      });
    },
  });

  const updateRegionMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => api.updateRegion(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/regions"] });
      toast({
        title: "Success",
        description: "Region updated successfully",
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update region",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (region) {
      setFormData({
        name: region.name,
      });
    } else {
      setFormData({
        name: "",
      });
    }
  }, [region]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (region) {
      updateRegionMutation.mutate({ id: region.id, data: formData });
    } else {
      createRegionMutation.mutate(formData);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{region ? "Edit Region" : "Create New Region"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Region Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter region name"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createRegionMutation.isPending || updateRegionMutation.isPending}
            >
              {region ? "Update Region" : "Create Region"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}