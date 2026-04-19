import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const getDbUrl = createServerFn().handler(() => {
  return process.env.TURSO_DATABASE_URL
})

export const Route = createFileRoute('/')({
  component: App,
  loader() {
    return { dburl: getDbUrl() }
  }
})

function App() {
  const { dburl } = Route.useLoaderData()
  return (
    <div>
      <h1>hello world</h1>
      <p>DB url is: {dburl}</p>
    </div>
  )
}
