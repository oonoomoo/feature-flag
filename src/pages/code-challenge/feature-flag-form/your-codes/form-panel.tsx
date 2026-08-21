import GeneralForm from './components/sections/general-form'
import type { FormPanelProps } from './utils/form-panel.types'
import VariationsForm from './components/sections/variations-form'
import MetadataForm from './components/sections/metadata-form'
import DefaultForm from './components/sections/default-form'
import TargetForm from './components/sections/target-form'

export type { FormPanelProps } from './utils/form-panel.types'

export function FormPanel({ form, fieldPath }: FormPanelProps) {
  return (
    <section className="rounded-lg bg-neutral-800 p-6 text-neutral-100">
      <div className="space-y-5">
        <GeneralForm form={form} fieldPath={fieldPath} />
        <VariationsForm form={form} fieldPath={fieldPath} />
        <TargetForm form={form} fieldPath={fieldPath} />
        <DefaultForm form={form} fieldPath={fieldPath} />
        <MetadataForm form={form} fieldPath={fieldPath} />
      </div>
    </section>
  )
}
