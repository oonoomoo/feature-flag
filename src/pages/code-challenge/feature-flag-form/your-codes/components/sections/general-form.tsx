import { FieldLabel } from '#/components/ui/field-label'
import { FormInput } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-input'
import { FormSelect } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-select'
import type { SelectOption } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-select'
import { Switch } from '#/components/ui/switch'
import { Binary, Braces, CheckSquare, Text } from 'lucide-react'
import type { FormPanelProps } from '../../utils/form-panel.types'
import { formSchema } from '../../utils/form-schema'

function GeneralForm({ form, fieldPath }: FormPanelProps) {
  const flagTypes = [
    { value: 'boolean', label: 'boolean', icon: CheckSquare },
    { value: 'string', label: 'string', icon: Text },
    { value: 'number', label: 'number', icon: Binary },
    { value: 'json', label: 'JSON', icon: Braces },
  ] satisfies readonly SelectOption[]

  return (
    <section className="space-y-4">
      <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <form.Field
          name={`${fieldPath}.flagName`}
          validators={{
            onChange: formSchema.shape.flagName,
          }}
        >
          {(field: any) => {
            return (
              <FormInput
                field={field}
                label="Flag Name"
                placeholder="Flag Name"
                className="border-neutral-600 px-4"
              />
            )
          }}
        </form.Field>

        <form.Field name={`${fieldPath}.disable`}>
          {(field: any) => (
            <div className="flex items-center gap-4 pb-1">
              <FieldLabel
                htmlFor={field.name}
                className="text-sm text-neutral-200"
              >
                Disable
              </FieldLabel>
              <Switch
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                checked={field.state.value}
                onCheckedChange={field.handleChange}
              />
            </div>
          )}
        </form.Field>

        <form.Field name={`${fieldPath}.trackEvents`}>
          {(field: any) => (
            <div className="flex items-center gap-4 pb-1">
              <FieldLabel
                htmlFor={field.name}
                className="text-sm text-neutral-200"
              >
                Track event
              </FieldLabel>
              <Switch
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                checked={field.state.value}
                onCheckedChange={field.handleChange}
              />
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex items-start gap-8">
        <form.Field name={`${fieldPath}.flagType`}>
          {(field: any) => (
            <FormSelect
              field={field}
              options={flagTypes}
              selectLabel="Flag type"
              placeholder="Flag type"
              onValueChange={(value: string) => {
                field.handleChange(value)

                const variations =
                  form.getFieldValue(`${fieldPath}.variations`) ?? []
                form.setFieldValue(
                  `${fieldPath}.variations`,
                  variations.map((variation: any) => {
                    if (value === 'boolean') {
                      if (typeof variation.flagValue === 'boolean') {
                        return variation
                      }

                      const normalized = String(
                        variation.flagValue,
                      ).toLowerCase()
                      return {
                        ...variation,
                        flagValue:
                          normalized === 'true'
                            ? true
                            : normalized === 'false'
                              ? false
                              : variation.flagValue,
                      }
                    }

                    if (
                      value === 'string' &&
                      typeof variation.flagValue === 'boolean'
                    ) {
                      return {
                        ...variation,
                        flagValue: String(variation.flagValue),
                      }
                    }

                    if (
                      value === 'string' &&
                      typeof variation.flagValue === 'number'
                    ) {
                      return {
                        ...variation,
                        flagValue: String(variation.flagValue),
                      }
                    }

                    if (value === 'number') {
                      if (typeof variation.flagValue === 'number') {
                        return variation
                      }

                      const numberValue = Number(variation.flagValue)
                      return Number.isNaN(numberValue)
                        ? variation
                        : { ...variation, flagValue: numberValue }
                    }

                    return variation
                  }),
                )
              }}
            />
          )}
        </form.Field>

        <form.Field name={`${fieldPath}.version`}>
          {(field: any) => (
            <FormInput
              field={field}
              label="Version"
              placeholder="Version"
              validate={false}
            />
          )}
        </form.Field>
      </div>
    </section>
  )
}

export default GeneralForm
