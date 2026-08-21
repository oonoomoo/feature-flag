import { z } from 'zod'

export const formSchema = z.object({
  flagName: z.string().min(1, 'This field is required'),
})

export const variationSchema = z.object({
  name: z.string().min(1, 'This field is required'),
  flagValue: z.union([
    z.string().min(1, 'This field is required'),
    z.boolean(),
  ]),
})

export const targetingSchema = z.object({
  name: z.string().min(1, 'This field is required'),
})

export const variationsSchema = z.array(variationSchema)
