
"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList
} from "@/components/ui/command";
import { Command as CommandPrimitive } from "cmdk";
import { useFormContext, Controller } from "react-hook-form";

type MultiSelectProps = {
  options: string[];
  name: string;
  placeholder: string;
  defaultValues?: string[];
};

export function MultiSelect({ options, name, placeholder, defaultValues = [] }: MultiSelectProps) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValues}
      render={({ field }) => {
        const inputRef = React.useRef<HTMLInputElement>(null);
        const [open, setOpen] = React.useState(false);
        const [inputValue, setInputValue] = React.useState("");
        const selected = field.value || [];

        const handleUnselect = React.useCallback((value: string) => {
          field.onChange(selected.filter((s: string) => s !== value));
        }, [field, selected]);

        const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
          const input = inputRef.current;
          if (input) {
            if (e.key === "Delete" || e.key === "Backspace") {
              if (input.value === "") {
                const newSelected = [...selected];
                newSelected.pop();
                field.onChange(newSelected);
              }
            }
            if (e.key === "Escape") {
              input.blur();
            }
          }
        }, [field, selected]);

        const selectables = options.filter(option => !selected.includes(option));

        return (
          <Command onKeyDown={handleKeyDown} className="overflow-visible bg-transparent">
            <div
              className="group rounded-md border border-input px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
            >
              <div className="flex flex-wrap gap-1">
                {selected.map((value: string) => {
                  return (
                    <Badge key={value} variant="secondary" className="bg-primary/20 hover:bg-primary/30">
                      {value}
                      <button
                        className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleUnselect(value);
                          }
                        }}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        onClick={() => handleUnselect(value)}
                      >
                        <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                      </button>
                    </Badge>
                  )
                })}
                <CommandPrimitive.Input
                  ref={inputRef}
                  value={inputValue}
                  onValueChange={setInputValue}
                  onBlur={() => setOpen(false)}
                  onFocus={() => setOpen(true)}
                  placeholder={selected.length ? '' : placeholder}
                  className="ml-2 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
            <div className="relative mt-2">
              {open && selectables.length > 0 ? (
                <div className="absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
                  <CommandList>
                    <CommandGroup className="h-full max-h-60 overflow-auto">
                      {selectables.map((option) => {
                        return (
                          <CommandItem
                            key={option}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            onSelect={(value) => {
                              setInputValue("");
                              field.onChange([...selected, option]);
                            }}
                            className={"cursor-pointer"}
                          >
                            {option}
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </div>
              ) : null}
            </div>
          </Command>
        )
      }}
    />
  );
}
