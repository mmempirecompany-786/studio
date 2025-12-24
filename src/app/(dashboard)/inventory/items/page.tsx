import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/page-header";
import { inventory } from "@/lib/data";
import { AISuggestionSheet } from "../ai-suggestion-sheet";

export default function InventoryItemsPage() {
  return (
    <>
      <PageHeader
        title="Inventory Items"
        description="Monitor stock levels and receive low stock alerts."
      >
        <AISuggestionSheet />
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels</CardTitle>
          <CardDescription>
            A list of all items in your inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead className="w-[300px]">Stock Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Current / Capacity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => {
                const stockPercentage = (item.stock / item.capacity) * 100;
                let status: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock";
                let progressColor = "bg-green-500";
                
                if (stockPercentage < 10) {
                    status = "Out of Stock";
                    progressColor = "bg-red-500";
                } else if (stockPercentage < 30) {
                    status = "Low Stock";
                    progressColor = "bg-yellow-500";
                }

                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Progress value={stockPercentage} className="h-3 [&>div]:bg-primary" />
                    </TableCell>
                    <TableCell>
                        <span className={`text-sm font-semibold ${
                            status === 'In Stock' ? 'text-green-600' : 
                            status === 'Low Stock' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                            {status}
                        </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {item.stock} / {item.capacity} {item.unit}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
