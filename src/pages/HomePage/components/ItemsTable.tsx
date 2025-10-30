import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ItemT } from "@/typing/items";
import { Pencil, PlusIcon, Trash } from "lucide-react";

interface ItemsTableProps {
  itemsList: ItemT[];
  openAddItemModal: () => void;
  handleDeleteItem: (id: string) => void;
  handleSelectItem: (item: ItemT) => void;
}

const ItemsTable = ({
  itemsList,
  openAddItemModal,
  handleDeleteItem,
  handleSelectItem,
}: ItemsTableProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Items List</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end">
          <Button variant="outline" onClick={openAddItemModal}>
            Add Item
            <PlusIcon className="h-4 w-4" />
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Subtitle</TableHead>
              <TableHead>Date Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {itemsList.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.title}</TableCell>
                <TableCell>{item.subtitle}</TableCell>
                <TableCell>
                  {new Date(item.dateCreated).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    className="text-primary"
                    onClick={() => handleSelectItem(item)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    className="text-destructive"
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default React.memo(ItemsTable);
