import type { FormPanelProps } from '../../utils/form-panel.types'
import { ServeSelect } from '../serve/serve-select'
import type { ServeVariation } from '../serve/serve-select'

export function ServeForm({ form, fieldPath }: FormPanelProps) {
  return (
    <div className="flex items-center gap-4 rounded border p-4 pt-8">
      <form.Subscribe
        selector={({ values }: any) =>
          values.flags?.[Number(fieldPath.match(/\[(\d+)\]/)?.[1] ?? 0)]
            ?.variations ?? []
        }
      >
        {(variations: ServeVariation[]) => (
          <form.Field name={`${fieldPath}.defaultRuleType`}>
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

function DefaultForm({ form, fieldPath }: FormPanelProps) {
  return (
    <div>
      <span className="text-xl font-bold">Default</span>
      <div className="mt-4">
        <ServeForm form={form} fieldPath={fieldPath} />
      </div>
    </div>
  )
}

export default DefaultForm
