import type { HTMLAttributes, ReactElement } from "react";
import {
  cloneElement,
  createContext,
  forwardRef,
  useContext,
  useId,
} from "react";
import type { ControllerProps, FieldPath, FieldValues } from "react-hook-form";
import { Controller, FormProvider, useFormContext } from "react-hook-form";

import type { LabelProps } from "@/components/ui/label";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = createContext<FormFieldContextValue | undefined>(
  undefined,
);
const FormItemContext = createContext<{ id: string } | undefined>(undefined);

type FormItemProps = HTMLAttributes<HTMLDivElement>;
type FormLabelProps = LabelProps;
type FormControlProps = {
  children: ReactElement;
};
type FormDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
type FormMessageProps = HTMLAttributes<HTMLParagraphElement>;

export const Form = FormProvider;

export const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: ControllerProps<TFieldValues, TName>,
) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormFieldContext = () => {
  const context = useContext(FormFieldContext);
  if (!context) {
    throw new Error("useFormFieldContext must be used within <FormField>.");
  }
  return context;
};

const useFormField = () => {
  const fieldContext = useFormFieldContext();
  const itemContext = useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();
  const fieldState = getFieldState(fieldContext.name, formState);

  return {
    id: itemContext?.id,
    name: fieldContext.name,
    formItemId: itemContext?.id,
    formDescriptionId: itemContext
      ? `${itemContext.id}-description`
      : undefined,
    formMessageId: itemContext ? `${itemContext.id}-message` : undefined,
    ...fieldState,
  };
};

export const FormItem = forwardRef<HTMLDivElement, FormItemProps>(
  ({ className, ...props }, ref) => {
    const id = useId();

    return (
      <FormItemContext.Provider value={{ id }}>
        <div ref={ref} className={cn("grid gap-2", className)} {...props} />
      </FormItemContext.Provider>
    );
  },
);

FormItem.displayName = "FormItem";

export const FormLabel = forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, ...props }, ref) => {
    const { formItemId } = useFormField();
    return (
      <Label
        ref={ref}
        className={cn(className)}
        htmlFor={formItemId}
        {...props}
      />
    );
  },
);

FormLabel.displayName = "FormLabel";

export const FormControl = forwardRef<HTMLElement, FormControlProps>(
  ({ children }, ref) => {
    const { id, formDescriptionId, formMessageId } = useFormField();
    const describedBy = [
      children.props["aria-describedby"],
      formDescriptionId,
      formMessageId,
    ]
      .filter(Boolean)
      .join(" ");

    return cloneElement(children, {
      ref,
      id,
      "aria-describedby": describedBy || undefined,
    });
  },
);

FormControl.displayName = "FormControl";

export const FormDescription = forwardRef<
  HTMLParagraphElement,
  FormDescriptionProps
>(({ className, children, ...props }, ref) => {
  const { formDescriptionId } = useFormField();
  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn(
        "text-sm text-neutral-500 dark:text-neutral-400",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
});

FormDescription.displayName = "FormDescription";

export const FormMessage = forwardRef<HTMLParagraphElement, FormMessageProps>(
  ({ className, children, ...props }, ref) => {
    const { formMessageId, error } = useFormField();
    const message = error?.message;
    const body = message ? String(message) : children;

    if (!body) {
      return null;
    }

    return (
      <p
        ref={ref}
        id={formMessageId}
        className={cn("text-sm text-red-600 dark:text-red-400", className)}
        {...props}
      >
        {body}
      </p>
    );
  },
);

FormMessage.displayName = "FormMessage";
