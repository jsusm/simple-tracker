import { buttonVariants } from '#/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#/components/ui/empty'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemHeader, ItemTitle } from '#/components/ui/item'
import { getActivities } from '#/server/activities'
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookUserIcon, ChevronRightIcon } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: App,
  async loader() {
    return { activities: await getActivities() }
  }
})

function App() {
  const { activities } = Route.useLoaderData()
  return (
    <div className='mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-8'>
      <header className="flex items-center justify-between gap-4">
        <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight first:mt-0">Activities</h2>
        <div>
          <Link to="/activities/new" className={buttonVariants()}>
            Create Activity
          </Link>
        </div>
      </header>
      <main>
        {activities.length ? (
          <ItemGroup className="grid grid-cols-1 md:grid-cols-3">
            {activities.map((activity) => (
              <Item key={activity.id} variant="outline" className="gap-3 p-4" size="xs" asChild>
                <Link to="/activities/$activityId" params={{ activityId: String(activity.id) }}>
                  <ItemContent>
                    <ItemHeader className="items-start gap-3">
                      <div className="space-y-1">
                        <ItemTitle>{activity.name}</ItemTitle>
                        <ItemDescription className="line-clamp-1">
                          {activity.description || 'No description yet.'}
                        </ItemDescription>
                      </div>
                    </ItemHeader>
                  </ItemContent>
                  <ItemActions>
                    <ChevronRightIcon className='size-4' />
                  </ItemActions>
                </Link>
              </Item>
            ))}
          </ItemGroup>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant='icon'>
                <BookUserIcon />
              </EmptyMedia>
              <EmptyTitle>No Activities yet</EmptyTitle>
              <EmptyDescription>
                You haven't created any activity yet. Get started by creating your first activity.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Link to="/activities/new" className={buttonVariants()}>
                Create New Activity
              </Link>
            </EmptyContent>
          </Empty>
        )}
      </main>
    </div>
  )
}
