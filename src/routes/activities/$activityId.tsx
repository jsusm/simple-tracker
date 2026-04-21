import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '#/components/ui/breadcrumb'
import { Button, buttonVariants } from '#/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '#/components/ui/dropdown-menu'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyContent, EmptyDescription } from '#/components/ui/empty'
import { getActivity, getRecords } from '#/server/activities'
import { createFileRoute, Link } from '@tanstack/react-router'
import { EllipsisIcon, PencilIcon, TableIcon, Trash2Icon } from 'lucide-react'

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
  const newRecordLink = (
    <Link to="/activities/new" className={buttonVariants({ className: 'w-full sm:w-auto' })}>
      New Record
    </Link>
  )

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 pb-24 sm:px-8 sm:pb-8">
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

        <div className="flex gap-4 items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">{activity.name}</h1>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden sm:block">
              {newRecordLink}
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open activity actions">
                  <EllipsisIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 min-w-48">
                <DropdownMenuItem>
                  <PencilIcon />
                  Update
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive">
                  <Trash2Icon />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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

      <div className="fixed inset-x-0 bottom-0 border-t bg-background/95 p-4 backdrop-blur sm:hidden">
        <div className="mx-auto max-w-5xl">
          {newRecordLink}
        </div>
      </div>
    </div>
  )
}
