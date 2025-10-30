import React from "react";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Dialog } from "@/components/ui/dialog";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { itemSchema } from "./schema";
import { Label } from "@/components/ui/label";
import type { ItemT } from "@/typing/items";

interface AddItemModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  handleAddItemSubmit: (values: Pick<ItemT, "title" | "subtitle">) => void;
}

const AddItemModal = ({
  open,
  setOpen,
  handleAddItemSubmit,
}: AddItemModalProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Item</DialogTitle>
        </DialogHeader>
        <DialogDescription>Add a new item to the list</DialogDescription>
        <Formik
          validationSchema={itemSchema}
          initialValues={{ title: "", subtitle: "" }}
          onSubmit={(values) => {
            handleAddItemSubmit(values);
            setOpen(false);
          }}
        >
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">Title</Label>
              <Field name="title" as={Input} />
              <ErrorMessage
                name="title"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="subtitle">Subtitle</Label>
              <Field name="subtitle" as={Input} />
              <ErrorMessage
                name="subtitle"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <Button type="submit" className="w-full">
              Submit
              <PlusIcon className="h-4 w-4" />
            </Button>
          </Form>
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default React.memo(AddItemModal);
