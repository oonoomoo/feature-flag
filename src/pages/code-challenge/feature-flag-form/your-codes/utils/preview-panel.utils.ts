type ProgressiveRolloutPhase = {
  variation?: string
  percentage?: number | string
  date?: string
}

type RolloutRule = {
  percentage?: Record<string, number | string>
  progressiveRollout?: {
    initial?: ProgressiveRolloutPhase
    end?: ProgressiveRolloutPhase
  }
}

export type PreviewPanelValues = {
  flagName: string
  disable: boolean
  trackEvents: boolean
  version: string
  flagType: string
  variations: Array<{
    name: string
    flagValue: boolean | string
  }>
  name?: string
  targeting: Array<
    {
      name?: string
      combinator?: string
      rules?: Array<{
        field?: string
        operator?: string
        value?: string
      }>
      variation?: string
    } & RolloutRule
  >
  metadata: Array<{
    key: string
    value: string
  }>
  defaultRule: {
    variation?: string
    percentage?: Record<string, number | string>
    progressiveRollout?: {
      initial?: ProgressiveRolloutPhase
      end?: ProgressiveRolloutPhase
    }
  }
  defaultRuleType: string
}

const initialProgressiveDate = '2026-08-20T16:41:01.883Z'
const endProgressiveDate = '2026-08-30T16:41:01.883Z'

const toNumber = (value: number | string | undefined, fallback: number) =>
  value === '' || value === undefined ? fallback : Number(value)

const quoteQueryValue = (value: string) => `"${value.replaceAll('"', '\\"')}"`

function buildPreviewForFlag(values: PreviewPanelValues) {
  const variationNames = values.variations.map((variation) => variation.name)
  const firstVariation = variationNames[0] || 'Variation_1'
  const progressiveRollout = values.defaultRule.progressiveRollout

  const targeting = values.targeting.map((rule) => {
    const combinator = rule.combinator ?? 'and'
    const query = (rule.rules ?? [])
      .filter((condition) => condition.field && condition.operator)
      .map((item) => {
        const expression = `${item.field} ${item.operator}`

        return item.value
          ? `${expression} ${quoteQueryValue(item.value)}`
          : expression
      })
      .join(` ${combinator} `)

    const variation = rule.variation ?? firstVariation
    const serve =
      variation === 'percentage'
        ? {
            percentage: Object.fromEntries(
              variationNames.map((name) => {
                const value = rule.percentage?.[name] ?? 0

                return [name, value === '' ? 0 : Number(value)]
              }),
            ),
          }
        : variation === 'progressiveRollout'
          ? {
              progressiveRollout: {
                initial: {
                  variation:
                    rule.progressiveRollout?.initial?.variation ||
                    firstVariation,
                  percentage: toNumber(
                    rule.progressiveRollout?.initial?.percentage,
                    0,
                  ),
                  date:
                    rule.progressiveRollout?.initial?.date ||
                    initialProgressiveDate,
                },
                end: {
                  variation:
                    rule.progressiveRollout?.end?.variation || firstVariation,
                  percentage: toNumber(
                    rule.progressiveRollout?.end?.percentage,
                    100,
                  ),
                  date:
                    rule.progressiveRollout?.end?.date || endProgressiveDate,
                },
              },
            }
          : { variation }

    return {
      name: rule.name ?? '',
      query,
      ...serve,
    }
  })

  const defaultRule =
    values.defaultRuleType === 'percentage'
      ? {
          percentage: Object.fromEntries(
            variationNames.map((name) => {
              const value = values.defaultRule.percentage?.[name] ?? 0

              return [name, value === '' ? 0 : Number(value)]
            }),
          ),
        }
      : values.defaultRuleType === 'progressiveRollout'
        ? {
            progressiveRollout: {
              initial: {
                variation:
                  progressiveRollout?.initial?.variation || firstVariation,
                percentage: toNumber(
                  progressiveRollout?.initial?.percentage,
                  0,
                ),
                date:
                  progressiveRollout?.initial?.date || initialProgressiveDate,
              },
              end: {
                variation: progressiveRollout?.end?.variation || firstVariation,
                percentage: toNumber(progressiveRollout?.end?.percentage, 100),
                date: progressiveRollout?.end?.date || endProgressiveDate,
              },
            },
          }
        : {
            variation: values.defaultRuleType,
          }

  return {
    [values.flagName || 'flag_name']: {
      disable: values.disable,
      trackEvents: values.trackEvents,
      version: values.version,
      flagType: values.flagType,
      variations: Object.fromEntries(
        values.variations.map((variation, index) => [
          variation.name || `Variation_${index + 1}`,
          variation.flagValue,
        ]),
      ),
      targeting,
      metadata: Object.fromEntries(
        values.metadata.map((metadata) => [metadata.key, metadata.value]),
      ),
      defaultRule,
    },
  }
}

export function buildPreview(values: PreviewPanelValues[]) {
  return values.map(buildPreviewForFlag)
}
