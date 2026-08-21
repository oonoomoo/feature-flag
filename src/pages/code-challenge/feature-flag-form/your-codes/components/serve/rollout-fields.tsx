import { Button } from '#/components/ui/button'
import { Calendar } from '#/components/ui/calendar'
import { Input } from '#/components/ui/input'
import { Progress } from '#/components/ui/progress'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui/popover'
import { FormSelect } from '../fields/form-select'
import { Check, CircleHelp } from 'lucide-react'
import { useState } from 'react'

type Variation = {
  name: string
  flagValue: boolean | string
}

const getValueAtPath = (values: any, path: string) =>
  path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean)
    .reduce((value, key) => value?.[key], values)

function ProgressiveDatePicker({ field }: { field: any }) {
  const [open, setOpen] = useState(false)
  const selectedDate = field.state.value
    ? new Date(field.state.value)
    : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-auto max-w-full justify-between rounded border-transparent bg-neutral-700 text-neutral-100 hover:bg-neutral-600 xl:w-[190px]"
        >
          {selectedDate && !Number.isNaN(selectedDate.getTime())
            ? selectedDate.toLocaleString('en-US', {
                month: '2-digit',
                day: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            : 'Select date'}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto overflow-hidden rounded border-neutral-600 bg-neutral-100 p-0 text-neutral-900"
        align="start"
      >
        <Calendar
          mode="single"
          selected={selectedDate}
          className="bg-neutral-800 text-neutral-900"
          classNames={{
            day_button:
              'text-neutral-900 hover:bg-neutral-700 hover:text-white data-[selected-single=true]:bg-teal-500 data-[selected-single=true]:text-white',
            outside: 'text-neutral-500',
            today: 'bg-neutral-700 text-neutral-100',
          }}
          onSelect={(date) => {
            field.handleChange(date?.toISOString() ?? '')
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export function PercentageRollout({
  form,
  variations,
  rulePath,
}: {
  form: any
  variations: Variation[]
  rulePath: string
}) {
  return (
    <div className="col-span-2 text-sm italic text-neutral-300">
      A percentage rollout means that your users are divided in different
      buckets, and you serve different variations to them. Note that a user will
      always have the same variation.
      <form.Subscribe
        selector={({ values }: any) =>
          getValueAtPath(values, `${rulePath}.percentage`)
        }
      >
        {(percentages: Record<string, number | string> = {}) => {
          const totalPercentage = Object.values(percentages).reduce<number>(
            (total, value) => total + Number(value || 0),
            0,
          )

          return (
            <>
              <ul className="mt-4 list-disc space-y-2 pl-5 not-italic">
                {variations
                  .filter((variation) => variation.name.trim())
                  .map((variation) => (
                    <li key={variation.name}>
                      <div className="grid grid-cols-[auto_auto_1fr] items-center gap-2 text-sm text-neutral-200">
                        <form.Field
                          name={`${rulePath}.percentage.${variation.name}`}
                        >
                          {(percentageField: any) => (
                            <Input
                              className="rounded border-transparent bg-neutral-700 focus:placeholder-transparent focus-visible:ring-0"
                              type="number"
                              max={100}
                              value={percentageField.state.value ?? 0}
                              onChange={(event) =>
                                percentageField.handleChange(
                                  event.target.value === ''
                                    ? ''
                                    : Number(event.target.value),
                                )
                              }
                            />
                          )}
                        </form.Field>
                        <span>%</span>
                        <span>{variation.name}</span>
                      </div>
                    </li>
                  ))}
              </ul>
              {totalPercentage > 100 ? (
                <div className="mt-4 not-italic text-red-400">
                  The total percentage cannot be more than 100%
                </div>
              ) : (
                <div className="flex items-baseline gap-3 not-italic text-black">
                  <Progress
                    value={Math.min(totalPercentage, 100)}
                    className="mt-4 h-2 bg-white"
                  />
                  {totalPercentage < 100 ? (
                    `${totalPercentage}%`
                  ) : (
                    <Check className="size-5 translate-y-1 rounded-full bg-green-700 p-1 text-white" />
                  )}
                </div>
              )}
            </>
          )
        }}
      </form.Subscribe>
    </div>
  )
}

export function ProgressiveRollout({
  form,
  variations,
  rulePath,
}: {
  form: any
  variations: Variation[]
  rulePath: string
}) {
  const variationOptions = variations
    .filter((variation) => variation.name.trim())
    .map((variation) => ({ value: variation.name, label: variation.name }))

  const renderRow = (phase: 'initial' | 'end', label: string) => (
    <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap xl:gap-4">
      <span className="whitespace-nowrap">{label}</span>
      <form.Field name={`${rulePath}.progressiveRollout.${phase}.date`}>
        {(field: any) => <ProgressiveDatePicker field={field} />}
      </form.Field>
      <span className="whitespace-nowrap">and serve</span>
      <form.Field name={`${rulePath}.progressiveRollout.${phase}.variation`}>
        {(field: any) => (
          <FormSelect
            field={field}
            options={variationOptions}
            showIcon={false}
            triggerClassName="w-[180px] max-w-full min-w-0"
          />
        )}
      </form.Field>
      <span>to</span>
      <form.Field name={`${rulePath}.progressiveRollout.${phase}.percentage`}>
        {(field: any) => (
          <Input
            type="number"
            value={field.state.value ?? ''}
            onBlur={field.handleBlur}
            onChange={(event) =>
              field.handleChange(
                event.target.value === '' ? '' : Number(event.target.value),
              )
            }
            className="w-[72px] rounded border-transparent bg-neutral-700 text-neutral-100"
          />
        )}
      </form.Field>
      <span className="flex items-center gap-2">
        %<CircleHelp className="size-4 text-neutral-200" />
      </span>
    </div>
  )

  return (
    <div className="col-span-2 text-sm text-neutral-300">
      <p className="mb-6 text-sm italic">
        A progressive rollout allows you to increase the percentage of your flag
        over time.
        <br />
        You can select a release ramp where the percentage of your flag will
        increase progressively between the start date and the end date.
      </p>
      <div className="space-y-4">
        {renderRow('initial', 'Start on the')}
        {renderRow('end', 'Stop on the')}
      </div>
    </div>
  )
}
