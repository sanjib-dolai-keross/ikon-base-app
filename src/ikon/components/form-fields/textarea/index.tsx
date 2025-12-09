
import React from "react";
import { FormTextareaProps } from "@/ikon/components/form-fields/types";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, Textarea } from "ikoncomponents";

function FormTextarea({
  formControl,
  name,
  label,
  formItemClass,
  formDescription,
  ...textAreaProps
}: FormTextareaProps) {
  return (
    <>
      <FormField
        control={formControl}
        name={name}
        render={({ field }) => (
          <FormItem className={formItemClass}>
            {label && <FormLabel>{label}</FormLabel>}
            <FormControl>
              <Textarea {...field} {...textAreaProps} />
            </FormControl>
            {formDescription && (
              <FormDescription>{formDescription}</FormDescription>
            )}
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}

export default FormTextarea;
