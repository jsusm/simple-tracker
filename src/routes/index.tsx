import { buttonVariants } from '#/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#/components/ui/empty'
import { getActivities } from '#/server/activities'
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookUserIcon } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: App,
  async loader() {
    return { activities: await getActivities() }
  }
})

function App() {
  const { activities } = Route.useLoaderData()
  return (
    <div className='mx-auto max-w-5xl py-8'>
      <header className="flex justify-between items-center">
        <h2 className="scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0">Activities</h2>
        <div>
          <Link to="/activities/new" className={buttonVariants()}>
            Create Activity
          </Link>
        </div>
      </header>
      <main>
        {activities.length ? (
          <ul>
            {activities.map(a => (<li>{a.name}</li>))}
          </ul>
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
