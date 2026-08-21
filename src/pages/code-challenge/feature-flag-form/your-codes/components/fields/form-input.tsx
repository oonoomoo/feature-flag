import type { ComponentProps } from 'react'
import { Field, FieldError } from '#/components/ui/field'
import { FieldLabel } from '#/components/ui/field-label'
import { Input } from '#/components/ui/input'
import { cn } from '#/lib/utils'

type FormInputProps = Omit<
  ComponentProps<typeof Input>,
  'name' | 'value' | 'onChange' | 'onBlur'
> & {
  field: any
  label: string
  validate?: boolean
  parseValue?: (value: string) => string | boolean | number
}

function FormInput({
  field,
  label,
  validate = true,
  parseValue,
  className,
  ...props
}: FormInputProps) {
  const isInvalid = validate && field.state.meta.errors.length > 0
  const hasValue =
    field.state.value !== undefined &&
    field.state.value !== null &&
    String(field.state.value).length > 0

  return (
    <Field data-invalid={isInvalid} className="group relative">
      <FieldLabel
        htmlFor={field.name}
        className={cn(
          'absolute -top-2 left-3 z-10 bg-neutral-800 px-1 text-xs text-neutral-200 transition-opacity group-focus-within:opacity-100',
          hasValue ? 'opacity-100' : 'opacity-0',
        )}
      >
        {label}
      </FieldLabel>
      <Input
        {...props}
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(event) =>
          field.handleChange(
            parseValue ? parseValue(event.target.value) : event.target.value,
          )
        }
        className={cn(
          'rounded border-transparent bg-neutral-700 px-3 text-neutral-100 focus:placeholder-transparent focus-visible:ring-0',
          className,
        )}
      />
      {isInvalid && (
        <FieldError
          errors={field.state.meta.errors}
          className="absolute right-0 -top-5 w-full text-right text-xs text-red-400"
        />
      )}
    </Field>
  )
}

export { FormInput }
