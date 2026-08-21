import type { FormPanelProps } from '../../utils/form-panel.types'
import { FormInput } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-input'
import { FieldGroup } from '#/components/ui/field'
import { Button } from '#/components/ui/button'
import { Minus, Plus } from 'lucide-react'
import { variationSchema } from '../../utils/form-schema'

function VariationsForm({ form, fieldPath }: FormPanelProps) {
  const parseFlagValue = (flagType: string) => (value: string) => {
    if (flagType === 'number') {
      if (value === '') return value

      const numberValue = Number(value)
      return Number.isNaN(numberValue) ? value : numberValue
    }

    if (flagType !== 'boolean') return value

    const normalized = value.toLowerCase()
    if (normalized === 'true') return true
    if (normalized === 'false') return false
    return value
  }

  return (
    <div>
      <span className="text-xl font-bold">Variations</span>
      <form.Subscribe
        selector={({ values }: any) =>
          values.flags?.[Number(fieldPath.match(/\[(\d+)\]/)?.[1] ?? 0)]
            ?.flagType
        }
      >
        {(flagType: string) => (
          <form.Field name={`${fieldPath}.variations`} mode="array">
            {(field: any) => (
              <FieldGroup className="mt-2 gap-4">
                {field.state.value.map((_: unknown, index: number) => (
                  <div
                    key={index}
                    className="col-span-2 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-start gap-x-1 mt-2 "
                  >
                    <form.Field
                      name={`${fieldPath}.variations[${index}].name`}
                      validators={{
                        onChange: variationSchema.shape.name,
                      }}
                    >
                      {(subField: any) => {
                        return (
                          <FormInput
                            field={subField}
                            label="Name"
                            placeholder="Name"
                          />
                        )
                      }}
                    </form.Field>
                    <form.Field
                      name={`${fieldPath}.variations[${index}].flagValue`}
                      validators={{
                        onChange: variationSchema.shape.flagValue,
                      }}
                    >
                      {(subField: any) => {
                        return (
                          <FormInput
                            field={subField}
                            label="Flag Value"
                            placeholder="Flag Value"
                            parseValue={parseFlagValue(flagType)}
                          />
                        )
                      }}
                    </form.Field>

                    <Button
                      type="button"
                      onClick={() => field.removeValue(index)}
                      className="ml-4 mt-1 size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
                    >
                      <Minus className="text-white" />
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  aria-label="Add variation"
                  onClick={() => field.pushValue({ name: '', flagValue: '' })}
                  className="col-span-2 size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
                >
                  <Plus className="text-white" />
                </Button>
              </FieldGroup>
            )}
          </form.Field>
        )}
      </form.Subscribe>
    </div>
  )
}

export default VariationsForm
