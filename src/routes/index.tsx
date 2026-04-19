import { db } from '#/db'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const getDbUrl = createServerFn().handler(() => {
  return process.env.TURSO_DATABASE_URL
})

const useDb = createServerFn().handler(async () => {
  const result = await db.run("select 1")
  const r = result.rows.at(0)
  console.log({r})
  return "1"
})

export const Route = createFileRoute('/')({
  component: App,
  loader() {
    return { dburl: getDbUrl(), db: useDb()}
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
