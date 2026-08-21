import type { FormPanelProps } from '../../form-panel-types'
import { ServeSelect, type ServeVariation } from '../serve/serve-select'

export function ServeForm({ form }: FormPanelProps) {
  return (
    <div className="flex items-center gap-4 rounded border p-4 pt-8">
      <form.Subscribe
        selector={({ values }: { values: { variations: ServeVariation[] } }) =>
          values.variations
        }
      >
        {(variations: ServeVariation[]) => (
          <form.Field name="defaultRuleType">
            {(field: any) => (
              <ServeSelect
                field={field}
                form={form}
                variations={variations}
                label="Serve"
                triggerClassName="w-[220px]"
              />
            )}
          </form.Field>
        )}
      </form.Subscribe>
    </div>
  )
}

function DefaultForm({ form }: FormPanelProps) {
  return (
    <div>
      <span className="text-xl font-bold">Default</span>
      <div className="mt-4">
        <ServeForm form={form} />
      </div>
    </div>
  )
}

export default DefaultForm
