"use client";

import { ChevronDownIcon } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { useImperativeHandle, useState } from "react";

type DatePickerProps = {
  id: string;
  name: string;
  defaultValue?: string;
  imperativeHandle?: React.RefObject<{ reset: () => void } | null>;
};

export const DatePicker = ({
  id,
  name,
  defaultValue,
  imperativeHandle,
}: DatePickerProps) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(
    defaultValue ? new Date(defaultValue) : new Date()
  );

  useImperativeHandle(imperativeHandle, () => ({
    reset: () => setDate(new Date()),
  }));

  const formattedStringDate = date ? format(date, "yyyy-MM-dd") : "";

  return (
    <div className="flex flex-col gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id={id}
            className="w-48 justify-between font-normal"
          >
            {date ? format(date, "yyyy-MM-dd") : "Select date"}
            <ChevronDownIcon />
            <input type="hidden" name={name} value={formattedStringDate} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
