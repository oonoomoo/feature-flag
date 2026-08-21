import { FormSelect } from '../fields/form-select'
import { FieldLabel } from '#/components/ui/field-label'
import { PercentageRollout, ProgressiveRollout } from './rollout-fields'

export type ServeVariation = {
  name: string
  flagValue: boolean | string
}

type ServeSelectProps = {
  field: any
  variations: ServeVariation[]
  triggerClassName?: string
  includeRolloutOptions?: boolean
  label?: string
  form?: any
  rulePath?: string
}

function ServeSelect({
  field,
  variations,
  triggerClassName,
  includeRolloutOptions = true,
  label,
  form,
  rulePath = 'defaultRule',
}: ServeSelectProps) {
  const serveTypes = [
    ...variations
      .filter((variation) => variation.name.trim())
      .map((variation) => ({
        value: variation.name,
        label: variation.name,
      })),
    ...(includeRolloutOptions
      ? [
          { value: 'percentage', label: 'a percentage rollout' },
          { value: 'progressiveRollout', label: 'a progressive rollout' },
        ]
      : []),
  ]

  const select = (
    <FormSelect
      field={field}
      options={serveTypes}
      selectLabel="Variation"
      showIcon={false}
      triggerClassName={triggerClassName}
    />
  )

  const rolloutContent = (
    <>
      {form && field.state.value === 'percentage' && (
        <PercentageRollout
          form={form}
          variations={variations}
          rulePath={rulePath}
        />
      )}
      {form && field.state.value === 'progressiveRollout' && (
        <ProgressiveRollout
          form={form}
          variations={variations}
          rulePath={rulePath}
        />
      )}
    </>
  )

  if (!label) {
    return form ? (
      <div className="flex min-w-0 flex-col gap-2">
        {select}
        {rolloutContent}
      </div>
    ) : (
      select
    )
  }

  return (
    <div className="col-span-2 grid grid-cols-2 items-center gap-y-2">
      <div className="col-span-2 flex gap-x-4">
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        {select}
      </div>
      {rolloutContent}
    </div>
  )
}

export { ServeSelect }
