import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Crime {
  id: string;
  crimeType: string;
  date: string;
  location: string;
  severity: number;
  description: string;
}

interface CrimeTableProps {
  crimes: Crime[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const getSeverityColor = (severity: number) => {
  if (severity >= 4) return "bg-destructive text-destructive-foreground";
  if (severity >= 3) return "bg-chart-4 text-white";
  return "bg-chart-2 text-white";
};

export default function CrimeTable({ crimes, onEdit, onDelete }: CrimeTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(crimes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCrimes = crimes.slice(startIndex, endIndex);

  return (
    <Card data-testid="card-crime-table">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Crime Records</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentCrimes.map((crime) => (
                <TableRow key={crime.id} data-testid={`row-crime-${crime.id}`}>
                  <TableCell className="font-medium">{crime.crimeType}</TableCell>
                  <TableCell>{new Date(crime.date).toLocaleDateString()}</TableCell>
                  <TableCell>{crime.location}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(crime.severity)}>
                      {crime.severity}/5
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{crime.description}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(crime.id)}
                        data-testid={`button-edit-${crime.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(crime.id)}
                        data-testid={`button-delete-${crime.id}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(endIndex, crimes.length)} of {crimes.length} crimes
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                data-testid="button-prev-page"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                data-testid="button-next-page"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
