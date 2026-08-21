import GeneralForm from './components/sections/general-form'
import { type FormPanelProps } from './form-panel-types'
import VariationsForm from './components/sections/variations-form'
import MetadataForm from './components/sections/metadata-form'
import DefaultForm from './components/sections/default-form'
import TargetForm from './components/sections/target-form'

export type { FormPanelProps } from './form-panel-types'

export function FormPanel({ form }: FormPanelProps) {
  return (
    <section className="rounded-lg bg-neutral-800 p-6 text-neutral-100">
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          form.handleSubmit()
        }}
      >
        <GeneralForm form={form} />
        <VariationsForm form={form} />
        <TargetForm form={form} />
        <DefaultForm form={form} />
        <MetadataForm form={form} />
      </form>
    </section>
  )
}
