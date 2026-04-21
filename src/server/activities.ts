import * as z from 'zod'
import { ActivitiesTypes } from '../db/schema'
import { createServerFn } from '@tanstack/react-start'
import * as activityRepo from '#/db/repositories/activitiesRepository'

// TODO: separate schema from server logic, schemas can be used in the client as well
export const createActivitySchema = z.object({
  type: z.literal(ActivitiesTypes),
  name: z.string().min(1),
  description: z.string().optional(),
  activityQualitiesLabels: z.array(z.string().min(1)).optional()
})

export const deleteActivitySchema = z.object({
  activityId: z.number(),
})

export const patchActivitySchema = createActivitySchema.extend({
  activityId: z.number(),
})

export const createActivityRecordSchema = z.object({
  value: z.number(),
  type: z.literal(ActivitiesTypes),
  note: z.string().optional(),
  activityId: z.number(),
})

export const deleteActivityRecordSchema = z.object({
  recordId: z.number(),
})

export const patchActivityRecordSchema = createActivityRecordSchema.extend({
  recordId: z.number(),
})

export const getActivitySchema = z.object({
  activityId: z.number()
})

export const paginationSchema = z.object({
  limit: z.number().gte(1).int(),
  offset: z.number().gte(0).int(),
})

export const getRecordsSchema = getActivitySchema.extend(paginationSchema.shape)


export const createActivity = createServerFn({ method: 'POST' })
  .inputValidator(createActivitySchema)
  .handler(async ({ data }) => {
    await activityRepo.createActivity({}, data)
  })

export const patchActivity = createServerFn({ method: 'POST' })
  .inputValidator(patchActivitySchema)
  .handler(async ({ data }) => {
    await activityRepo.patchActivity({}, data)
  })

export const deleteActivity = createServerFn({ method: 'POST' })
  .inputValidator(deleteActivitySchema)
  .handler(async ({ data }) => {
    await activityRepo.deleteActivity({}, data)
  })

export const createActivityRecord = createServerFn({ method: 'POST' })
  .inputValidator(createActivityRecordSchema)
  .handler(async ({ data }) => {
    await activityRepo.createRecord({}, data)
  })

export const patchActivityRecord = createServerFn({ method: 'POST' })
  .inputValidator(patchActivityRecordSchema)
  .handler(async ({ data }) => {
    await activityRepo.patchRecord({}, data)
  })

export const deleteActivityRecord = createServerFn({ method: 'POST' })
  .inputValidator(deleteActivityRecordSchema)
  .handler(async ({ data }) => {
    await activityRepo.deleteRecord({}, data)
  })

export const getActivities = createServerFn({ method: 'GET' })
  .handler(async () => {
    // TODO: Implement pagination
    return await activityRepo.getActivities({})
  })

export const getActivity = createServerFn({ method: 'GET' })
  .inputValidator(getActivitySchema)
  .handler(async ({ data }) => {
    return await activityRepo.getActivity({}, data)
  })

export const getRecords = createServerFn({ method: 'GET' })
.inputValidator(getRecordsSchema)
.handler(async ({data}) => {
  return await activityRepo.getActivityRecords({}, data)
})
