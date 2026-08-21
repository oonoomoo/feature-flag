import type { ComponentType } from 'react'
import { cn } from '#/lib/utils'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

type SelectOption = {
  value: string
  label: string
  icon?: ComponentType<{ className?: string }>
}

type FormSelectProps = {
  field: any
  options: readonly SelectOption[]
  placeholder?: string
  selectLabel?: string
  showIcon?: boolean
  triggerClassName?: string
  onValueChange?: (value: string) => void
}

function FormSelect({
  field,
  options,
  placeholder,
  selectLabel,
  showIcon = true,
  triggerClassName,
  onValueChange,
}: FormSelectProps) {
  return (
    <Select
      value={field.state.value}
      onValueChange={(value) => {
        field.handleChange(value)
        onValueChange?.(value)
      }}
    >
      <SelectTrigger
        id={field.name}
        className={cn(
          'rounded border-transparent bg-neutral-700 text-neutral-400',
          triggerClassName,
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded border-neutral-600 bg-neutral-100 text-neutral-100">
        <SelectGroup>
          {selectLabel && (
            <SelectLabel className="text-neutral-400">
              {selectLabel}
            </SelectLabel>
          )}
          {options.map((option) => {
            const Icon = option.icon

            return (
              <SelectItem
                key={option.value}
                value={option.value}
                className="text-neutral-900 focus:bg-neutral-600 focus:text-white"
              >
                <span className="flex items-center gap-2">
                  {showIcon && Icon && (
                    <Icon className="size-4 text-neutral-900" />
                  )}
                  {option.label}
                </span>
              </SelectItem>
            )
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export { FormSelect, type SelectOption }
