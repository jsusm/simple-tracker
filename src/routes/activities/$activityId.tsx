import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '#/components/ui/breadcrumb'
import { Button, buttonVariants } from '#/components/ui/button'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyContent, EmptyDescription } from '#/components/ui/empty'
import { getActivity, getRecords } from '#/server/activities'
import { createFileRoute, Link } from '@tanstack/react-router'
import { TableIcon } from 'lucide-react'

export const Route = createFileRoute('/activities/$activityId')({
  loader: async ({ params }) => {
    const activityId = Number(params.activityId)
    const activity = await getActivity({ data: { activityId } })
    const records = await getRecords({ data: { activityId, limit: 100, offset: 0 } })
    return { ...activity, records }
  },
  component: ActivityDetailRoute,
})

function ActivityDetailRoute() {
  const { activity, records } = Route.useLoaderData()

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-8">
      <header className="space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Activities</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{activity.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">{activity.name}</h1>

          {/*TODO: make this buttons a more button in mobile*/}
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link to="/activities/new" className={buttonVariants()}>
              New Record
            </Link>
            <Button variant="outline">Update</Button>
            <Button variant="destructive">Delete</Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {activity.description || 'No description yet.'}
        </p>
      </header>
      <main>
        {records.length ? (
          <ul>
            {records.map(r => (<li>{r.intValue}</li>))}
          </ul>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant='icon'>
                <TableIcon />
              </EmptyMedia>
              <EmptyTitle>No Records Yet</EmptyTitle>
              <EmptyDescription>
                You haven't added any records for this activity yet. Get started by creating your first record.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link to="/activities/new" className={buttonVariants()}>
                Create New Record
              </Link>
            </EmptyContent>
          </Empty>

        )}
      </main>
    </div>
  )
}
