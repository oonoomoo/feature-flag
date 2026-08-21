import { FormSelect } from '#/pages/code-challenge/feature-flag-form/your-codes/components/fields/form-select'
import { Button } from '#/components/ui/button'
import { FieldGroup } from '#/components/ui/field'
import { GripVertical, Minus, Plus, X } from 'lucide-react'
import { FormInput } from '../fields/form-input'
import type { FormPanelProps } from '../../utils/form-panel.types'
import { ServeSelect } from '../serve/serve-select'
import type { ServeVariation } from '../serve/serve-select'
import { targetingSchema } from '../../utils/form-schema'

const operatorOptions = [
  { value: 'eq', label: 'Equals To' },
  { value: 'ne', label: 'Not Equals To' },
  { value: 'lt', label: 'Less Than' },
  { value: 'gt', label: 'Greater Than' },
  { value: 'le', label: 'Less Than Equal To' },
  { value: 'ge', label: 'Greater Than Equal To' },
  { value: 'co', label: 'Contains' },
  { value: 'sw', label: 'Starts With' },
  { value: 'ew', label: 'Ends With' },
  { value: 'in', label: 'In a List' },
  { value: 'pr', label: 'Present' },
  { value: 'not', label: 'Not' },
]

const combinatorOptions = [
  { value: 'and', label: 'AND' },
  { value: 'or', label: 'OR' },
]

const newTargetingRule = (variation = 'Variation_1') => {
  const initialProgressiveDate = new Date()
  const endProgressiveDate = new Date(initialProgressiveDate)
  endProgressiveDate.setDate(endProgressiveDate.getDate() + 10)

  return {
    name: 'Rule 1',
    rules: [{ field: '', operator: 'eq', value: '' }],
    variation,
    combinator: 'and',
    percentage: {},
    progressiveRollout: {
      initial: {
        variation,
        percentage: 0,
        date: initialProgressiveDate.toISOString(),
      },
      end: {
        variation,
        percentage: 100,
        date: endProgressiveDate.toISOString(),
      },
    },
  }
}

function TargetForm({ form, fieldPath }: FormPanelProps) {
  return (
    <div>
      <span className="text-xl font-bold">Target specific users</span>

      <form.Field name={`${fieldPath}.targeting`} mode="array">
        {(field: any) => (
          <FieldGroup className="mt-4">
            <form.Subscribe
              selector={({ values }: any) =>
                values.flags?.[Number(fieldPath.match(/\[(\d+)\]/)?.[1] ?? 0)]
                  ?.variations ?? []
              }
            >
              {(variations: ServeVariation[]) => {
                const firstVariation =
                  variations.find((variation) => variation.name.trim())?.name ||
                  'Variation_1'

                return (
                  <>
                    {field.state.value.length === 0 && (
                      <div className="text-sm">Add Rule</div>
                    )}

                    {field.state.value.map((_: unknown, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="rounded border border-teal-400 bg-neutral-800 p-4 pt-6">
                          <form.Field
                            name={`${fieldPath}.targeting[${index}].name`}
                            validators={{
                              onChange: targetingSchema.shape.name,
                            }}
                          >
                            {(nameField: any) => (
                              <FormInput
                                field={nameField}
                                label="Rule name"
                                placeholder="Rule 1"
                                className="bg-neutral-800"
                              />
                            )}
                          </form.Field>

                          <form.Field
                            name={`${fieldPath}.targeting[${index}].rules`}
                            mode="array"
                          >
                            {(rulesField: any) => (
                              <div className="mt-2 rounded border border-slate-400 bg-neutral-700/40 p-2">
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                  <form.Field
                                    name={`${fieldPath}.targeting[${index}].combinator`}
                                  >
                                    {(combinatorField: any) => (
                                      <FormSelect
                                        field={combinatorField}
                                        selectLabel={'Combination'}
                                        options={combinatorOptions}
                                        showIcon={false}
                                        triggerClassName="w-[128px]"
                                      />
                                    )}
                                  </form.Field>
                                  <Button
                                    type="button"
                                    onClick={() =>
                                      rulesField.pushValue({
                                        field: '',
                                        operator: 'eq',
                                        value: '',
                                      })
                                    }
                                    className="rounded bg-neutral-500 px-3 text-white hover:bg-neutral-400"
                                  >
                                    +Rule
                                  </Button>
                                  <Button
                                    type="button"
                                    // onClick={() =>
                                    //   field.pushValue(
                                    //     newTargetingRule(firstVariation),
                                    //   )
                                    // }
                                    className="rounded bg-neutral-500 px-3 text-white hover:bg-neutral-400"
                                  >
                                    +Group
                                  </Button>
                                </div>

                                {rulesField.state.value.map(
                                  (_rule: unknown, ruleIndex: number) => (
                                    <div
                                      key={ruleIndex}
                                      className="mt-2 grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2"
                                    >
                                      <GripVertical className="size-4 text-neutral-300" />
                                      <form.Field
                                        name={`${fieldPath}.targeting[${index}].rules[${ruleIndex}].field`}
                                      >
                                        {(subField: any) => (
                                          <FormInput
                                            field={subField}
                                            label="Field"
                                            validate={false}
                                            placeholder="Field"
                                          />
                                        )}
                                      </form.Field>
                                      <form.Field
                                        name={`${fieldPath}.targeting[${index}].rules[${ruleIndex}].operator`}
                                      >
                                        {(subField: any) => (
                                          <FormSelect
                                            field={subField}
                                            selectLabel={'Operator'}
                                            options={operatorOptions}
                                            showIcon={false}
                                            triggerClassName="w-full"
                                          />
                                        )}
                                      </form.Field>
                                      <form.Field
                                        name={`${fieldPath}.targeting[${index}].rules[${ruleIndex}].value`}
                                      >
                                        {(subField: any) => (
                                          <FormInput
                                            field={subField}
                                            validate={false}
                                            label="Value"
                                            placeholder="Value"
                                          />
                                        )}
                                      </form.Field>
                                      <Button
                                        type="button"
                                        aria-label="Remove rule"
                                        onClick={() =>
                                          rulesField.removeValue(ruleIndex)
                                        }
                                        className="size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
                                      >
                                        <Minus className="text-white" />
                                      </Button>
                                    </div>
                                  ),
                                )}
                              </div>
                            )}
                          </form.Field>

                          <div className="mt-4">
                            <form.Field
                              name={`${fieldPath}.targeting[${index}].variation`}
                            >
                              {(serveField: any) => (
                                <ServeSelect
                                  field={serveField}
                                  variations={variations}
                                  form={form}
                                  rulePath={`${fieldPath}.targeting[${index}]`}
                                  label="Serve"
                                  triggerClassName="w-[220px]"
                                />
                              )}
                            </form.Field>
                          </div>
                        </div>

                        <Button
                          type="button"
                          onClick={() => field.removeValue(index)}
                          className="size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
                        >
                          <X className="text-white" />
                        </Button>
                      </div>
                    ))}

                    <Button
                      type="button"
                      aria-label="Add targeting group"
                      onClick={() =>
                        field.pushValue(newTargetingRule(firstVariation))
                      }
                      className="size-7 rounded-full bg-teal-500 p-0 text-teal-900 hover:bg-teal-200"
                    >
                      <Plus className="text-white" />
                    </Button>
                  </>
                )
              }}
            </form.Subscribe>
          </FieldGroup>
        )}
      </form.Field>
    </div>
  )
}

export default TargetForm
