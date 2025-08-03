import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye, Trash2, Clock, Plane } from "lucide-react";
import { TechnicianAssignment } from "@shared/schema";

interface AssignmentsTableProps {
  assignments: TechnicianAssignment[];
  onEdit: (assignment: TechnicianAssignment) => void;
  onDelete: (id: string) => void;
}

export default function AssignmentsTable({ assignments, onEdit, onDelete }: AssignmentsTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead>Date</TableHead>
            <TableHead>Technician</TableHead>
            <TableHead>Work Types</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {assignments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                No assignments found
              </TableCell>
            </TableRow>
          ) : (
            assignments.map((assignment) => (
              <TableRow key={assignment.id} className="hover:bg-gray-50">
                <TableCell className="font-medium">{assignment.date}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-xs font-medium">T</span>
                    </div>
                    <span>Technician</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">General Work</Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    {assignment.overtime && (
                      <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">
                        <Clock className="w-3 h-3 mr-1" />
                        Overtime
                      </Badge>
                    )}
                    {assignment.travel && (
                      <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                        <Plane className="w-3 h-3 mr-1" />
                        Travel
                      </Badge>
                    )}
                    {!assignment.overtime && !assignment.travel && (
                      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                        Regular
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(assignment)}>
                      <Edit className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4 text-gray-600" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onDelete(assignment.id)}>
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
  );
}
