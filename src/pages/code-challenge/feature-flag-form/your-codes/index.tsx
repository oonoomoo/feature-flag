import { useForm } from '@tanstack/react-form'
import { Button } from '#/components/ui/button'
import { FieldGroup } from '#/components/ui/field'
import { Minus, Plus } from 'lucide-react'
import { FormPanel } from './form-panel'
import { PreviewPanel } from './preview-panel'

function createDefaultValues() {
  const initialProgressiveDate = new Date()
  const endProgressiveDate = new Date(initialProgressiveDate)
  endProgressiveDate.setDate(endProgressiveDate.getDate() + 10)

  return {
    flagName: '',
    disable: true,
    trackEvents: false,
    version: '1',
    flagType: 'boolean',
    variations: [
      { name: 'Variation_1', flagValue: true },
      { name: 'Variation_2', flagValue: false },
    ],
    name: 'Rule 1',
    targeting: [],
    targetingServe: 'Variation_1',
    defaultRuleType: 'Variation_1',
    defaultRule: {
      variation: 'Variation_1',
      progressiveRollout: {
        initial: {
          variation: 'Variation_1',
          percentage: 0,
          date: initialProgressiveDate.toISOString(),
        },
        end: {
          variation: 'Variation_1',
          percentage: 100,
          date: endProgressiveDate.toISOString(),
        },
      },
    },
    targetingRule: {
      variation: 'Variation_1',
      percentage: {},
      progressiveRollout: {
        initial: {
          variation: 'Variation_1',
          percentage: 0,
          date: initialProgressiveDate.toISOString(),
        },
        end: {
          variation: 'Variation_1',
          percentage: 100,
          date: endProgressiveDate.toISOString(),
        },
      },
    },
    metadata: [],
  }
}

function YourCode() {
  const form = useForm({
    defaultValues: {
      flags: [createDefaultValues()],
    },
    onSubmit: async ({ value }) => {
      console.log('Form Submitted!', value)
    },
  })

  return (
    <main className="bg-neutral-900 p-4 md:p-8">
      <form
        className="grid gap-4 lg:grid-cols-3"
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className="col-span-2">
          <form.Field name="flags" mode="array">
            {(field: any) => (
              <FieldGroup className="space-y-4">
                {field.state.value.map((_: unknown, index: number) => (
                  <div key={index}>
                    <FormPanel form={form} fieldPath={`flags[${index}]`} />

                    {field.state.value.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => field.removeValue(index)}
                        className="mt-2 text-red-300 hover:bg-red-400/10 hover:text-red-200"
                      >
                        <Minus className="size-5 bg-red-900 rounded-full" />
                        Remove this flag
                      </Button>
                    )}
                  </div>
                ))}

                <Button
                  type="button"
                  onClick={() => field.pushValue(createDefaultValues())}
                  className="w-fit bg-transparent p-0 text-neutral-100 hover:bg-transparent"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-teal-400 text-teal-950">
                    <Plus />
                  </span>
                  Add another flag
                </Button>
              </FieldGroup>
            )}
          </form.Field>
        </div>

        <div className="col-span-1">
          <form.Subscribe selector={({ values }) => values.flags}>
            {(values) => <PreviewPanel values={values} />}
          </form.Subscribe>
        </div>
      </form>
    </main>
  )
}

export default YourCode
