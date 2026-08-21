import type { FormPanelProps } from '../../utils/form-panel.types'
import { FieldGroup } from '#/components/ui/field'
import { FormInput } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-input'
import { Button } from '#/components/ui/button'
import { Minus, Plus } from 'lucide-react'

function MetadataForm({ form, fieldPath }: FormPanelProps) {
  return (
    <div>
      <span className="text-xl font-bold">Metadata</span>
      <form.Field name={`${fieldPath}.metadata`} mode="array">
        {(field: any) => (
          <FieldGroup className="grid max-w-sm grid-cols-2 gap-4">
            {field.state.value.map((_: unknown, index: number) => (
              <div
                key={index}
                className="col-span-2 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-start gap-x-1 mt-2"
              >
                <form.Field name={`${fieldPath}.metadata[${index}].key`}>
                  {(subField: any) => {
                    return (
                      <FormInput
                        field={subField}
                        label="Key"
                        placeholder="Key"
                      ></FormInput>
                    )
                  }}
                </form.Field>
                <form.Field name={`${fieldPath}.metadata[${index}].value`}>
                  {(subField: any) => {
                    return (
                      <FormInput
                        field={subField}
                        label="Value"
                        placeholder="value"
                      ></FormInput>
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

            {field.state.value.length === 0 && (
              <div className="text-sm mt-4 col-span-2">
                Add new metadata to your flag
              </div>
            )}

            <Button
              type="button"
              aria-label="Add variation"
              onClick={() => field.pushValue({ key: '', value: '' })}
              className="col-span-2 size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
            >
              <Plus className="text-white" />
            </Button>
          </FieldGroup>
        )}
      </form.Field>
    </div>
  )
}

export default MetadataForm
