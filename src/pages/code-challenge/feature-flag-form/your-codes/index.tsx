import { useForm } from '@tanstack/react-form'
import { FormPanel } from './form-panel'
import { PreviewPanel } from './preview-panel'

type FormValues = {
  flagName: string
  disable: boolean
  trackEvents: boolean
  version: string
  flagType: string
  variations: Array<{
    name: string
    flagValue: boolean | string
  }>
  defaultRule: {
    variation: string
    progressiveRollout: {
      initial: {
        variation: string
        percentage: number
        date: string
      }
      end: {
        variation: string
        percentage: number
        date: string
      }
    }
  }
  defaultRuleType: string
}

const initialProgressiveDate = new Date()
const endProgressiveDate = new Date(initialProgressiveDate)
endProgressiveDate.setDate(endProgressiveDate.getDate() + 10)

function YourCode() {
  const form = useForm({
    defaultValues: {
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
    },
    onSubmit: async ({ value }: { value: FormValues }) => {
      console.log('Form Submitted!', value)
    },
  })

  return (
    <main className="bg-neutral-900 p-4 md:p-8">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="col-span-2">
          <FormPanel form={form} />
        </div>
        <div className="col-span-1">
          <form.Subscribe selector={({ values }) => values}>
            {(values) => <PreviewPanel values={values} />}
          </form.Subscribe>
        </div>
      </div>
    </main>
  )
}

export default YourCode
