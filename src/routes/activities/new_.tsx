import { Breadcrumb, BreadcrumbList, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbItem, BreadcrumbPage } from '#/components/ui/breadcrumb'
import { Button } from '#/components/ui/button'
import { FieldGroup, FieldLegend, FieldSet } from '#/components/ui/field'
import { useAppForm } from '#/hooks/form'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/activities/new_')({
  component: RouteComponent,
})

function RouteComponent() {
  const form = useAppForm({
    defaultValues: {
      type: '',
      name: '',
      description: '',
      activityQualitiesLabels: [],
    },
  })

  return (
    <div className='mx-auto max-w-5xl py-8 space-y-8'>
      <header className=''>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/" href="#">Activities</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Create Activity</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
      <main className="max-w-xl">
        <form onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}>
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Create Activity</FieldLegend>
            </FieldSet>
            <FieldGroup>
              <form.AppField
                name="name"
                children={(field) => (
                  <field.TextField label="Name" description="" />
                )}
              />
              <form.AppField
                name="description"
                children={(field) => (
                  <field.TextField label="Description" description="" />
                )}
              />
              <form.AppField
                name="type"
                children={(field) => (
                  <field.SelectInput
                    label="Activity type"
                    description="What type of data you want to register."
                    items={[
                      { label: 'Numeric', value: "numeric" },
                      { label: 'Qualitative', value: "qualitative" },
                      { label: 'Binary', value: "binary" },
                    ]}
                  />
                )}
              />
              <form.Subscribe selector={(state) => state.values.type}>
                {(activityType) =>
                  activityType === 'qualitative' ? (
                    <form.AppField
                      name="activityQualitiesLabels"
                      children={(field) => (
                        <field.QualitativeLabelsInput
                          label="Possible values"
                          description="Add the labels that describe this activity, then reorder them from best to worst or however you prefer."
                          placeholder="Very good"
                        />
                      )}
                    />
                  ) : null
                }
              </form.Subscribe>
              <Button type="submit" className="w-fit">
                Save Activity
              </Button>
            </FieldGroup>
          </FieldGroup>
        </form>
      </main>
    </div>
  )
}
