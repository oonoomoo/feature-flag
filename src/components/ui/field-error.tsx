import * as React from 'react'

import { cn } from '#/lib/utils.ts'

type FieldErrorProps = React.ComponentProps<'p'> & {
  errors?: readonly unknown[]
}

function getErrorMessage(error: unknown) {
  if (typeof error === 'string') return error

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error
  ) {
    return String(error.message)
  }

  return String(error)
}

function FieldError({ className, errors, children, ...props }: FieldErrorProps) {
  if (!errors?.length && !children) return null

  return (
    <p
      role="alert"
      className={cn('text-destructive text-sm', className)}
      {...props}
    >
      {children ?? errors?.map(getErrorMessage).join(', ')}
    </p>
  )
}

export { FieldError }
