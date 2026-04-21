import { eq, asc } from 'drizzle-orm';
import { db } from '..'
import { activities, activityQualitiesLabels, activityRecords } from '../schema'

// ------ Errors ------
export class ActivityRepositoryError extends Error {
  name = "ActivityRepositoryError"
  constructor(message: string) {
    super();
    this.message = message
  }
}

// ------ Types -------
export type ActivityRepositoryContext = {
}

export type ActivityType = 'binary' | 'numeric' | 'qualitative'

type CreateActivityPayload = {
  type: ActivityType,
  name: string,
  description?: string,
  activityQualitiesLabels?: string[],
}

type PatchActivityPayload = CreateActivityPayload & {
  activityId: number,
}

type CreateLablesPayload = {
  labels: string[],
  activityId: number,
}

type CreateActivityRecordPayload = {
  value: number,
  type: ActivityType,
  note?: string,
  activityId: number,
}
type PatchActivityRecordPayload = Omit<CreateActivityRecordPayload, 'activityId'> & {
  recordId: number,
}

// ------ Methods ------
export async function insertQualities(_: ActivityRepositoryContext, payload: CreateLablesPayload) {
  const labels = payload.labels.map((l, idx) => ({ label: l, order: idx, activityId: payload.activityId }))
  await db.insert(activityQualitiesLabels).values(labels)
}

export async function deleteQualities(_: ActivityRepositoryContext, payload: { activityId: number }) {
  await db.delete(activityQualitiesLabels).where(eq(activityQualitiesLabels.activityId, payload.activityId))
}

export async function createActivity(ctx: ActivityRepositoryContext, payload: CreateActivityPayload) {
  const { activityQualitiesLabels, ...activityData } = payload
  const newActivity = (await db.insert(activities).values(activityData).returning({ id: activities.id })).at(0)

  if (payload.type === 'qualitative' && newActivity && activityQualitiesLabels) {
    await insertQualities(ctx, { labels: activityQualitiesLabels, activityId: newActivity.id })
  }
}

export async function patchActivity(ctx: ActivityRepositoryContext, payload: PatchActivityPayload) {
  const { activityQualitiesLabels, activityId, ...activityData } = payload
  await db.update(activities).set({ ...activityData }).where(eq(activities.id, activityId))
  await deleteQualities(ctx, { activityId })
  if (payload.type === 'qualitative' && activityQualitiesLabels) {
    await insertQualities(ctx, { labels: activityQualitiesLabels, activityId })
  }
}

export async function deleteActivity(_: ActivityRepositoryContext, payload: { activityId: number }) {
  await db.delete(activities).where(eq(activities.id, payload.activityId))
}

function getRecordValues(type: ActivityType, value: number){
  let intValue = 0
  let floatValue = 0

  if (type === 'numeric') {
    floatValue = value
  } else {
    intValue = value
  }
  return {intValue, floatValue}
}

export async function createRecord(_: ActivityRepositoryContext, payload: CreateActivityRecordPayload) {
  const {intValue, floatValue} = getRecordValues(payload.type, payload.value)
  await db.insert(activityRecords).values({ intValue, floatValue, type: payload.type, note: payload.note, activityId: payload.activityId })
}

export async function patchRecord(_: ActivityRepositoryContext, payload: PatchActivityRecordPayload) {
  const {intValue, floatValue} = getRecordValues(payload.type, payload.value)

  await db.update(activityRecords).set({ intValue, floatValue, type: payload.type, note: payload.note }).where(eq(activityRecords.id, payload.recordId))
}

export async function deleteRecord(_: ActivityRepositoryContext, payload: { recordId: number }) {
  await db.delete(activityRecords).where(eq(activityRecords.id, payload.recordId))
}

export async function getActivities(_: ActivityRepositoryContext) {
  return await db.select().from(activities).limit(10)
}

export async function getActivity(_: ActivityRepositoryContext, payload: {activityId: number}) {
  const activityResults = (await db.select().from(activities).where(eq(activities.id, payload.activityId))).at(0)
  if(!activityResults) {
    throw new ActivityRepositoryError("Activity Not Found")
  }

  let qualitativeLabels: typeof activityQualitiesLabels.$inferSelect[] = [];

  if(activityResults.type === 'qualitative') {
     qualitativeLabels = await db.select().from(activityQualitiesLabels).where(eq(activityQualitiesLabels.activityId, payload.activityId))
  }
  return { activities: activityResults, qualitativeLabels }
}

export async function getActivityRecords(_: ActivityRepositoryContext, payload: {activityId: number, offset: number, limit: number }){
  const records = await db.select().from(activityRecords).where(eq(activityRecords.activityId, payload.activityId)).limit(payload.limit).offset(payload.offset).orderBy(asc(activityRecords.createdAt))
  return records
}
