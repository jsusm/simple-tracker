import { Breadcrumb, BreadcrumbList, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbItem, BreadcrumbPage } from '#/components/ui/breadcrumb'
import { Button } from '#/components/ui/button'
import { FieldGroup, FieldLegend, FieldSet } from '#/components/ui/field'
import { Spinner } from '#/components/ui/spinner'
import { useAppForm } from '#/hooks/form'
import { createActivity, createActivitySchema } from '#/server/activities'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/activities/new_')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const createActivityMutation = useMutation({
    mutationFn: createActivity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] })
    }
  })

  const form = useAppForm({
    defaultValues: {
      type: 'numeric',
      name: '',
      description: '',
      activityQualitiesLabels: [] as string[],
    },
    validators: {
      onChange: createActivitySchema,
    },
    async onSubmit({ value, formApi }) {
      const data = createActivitySchema.parse(value)
      await createActivityMutation.mutateAsync({ data })
      formApi.reset()
      navigate({ to: '/'})
    }
  })

  return (
    <div className='mx-auto max-w-5xl py-8 space-y-8 px-4 sm:px-8'>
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
                  <field.TextField
                    label="Name"
                    description=""
                    placeholder="Mood"
                  />
                )}
              />
              <form.AppField
                name="description"
                children={(field) => (
                  <field.TextField
                    label="Description"
                    description=""
                    placeholder="Track how you feel throughout the day"
                  />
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
              <form.Subscribe selector={(state) => state.isSubmitting}>
                {(isSubmitting) => (
                  <Button type="submit" className="w-full sm:w-fit" disabled={isSubmitting}>
                    {isSubmitting ? <Spinner /> : null}
                    {isSubmitting ? 'Saving Activity...' : 'Save Activity'}
                  </Button>
                )}
              </form.Subscribe>
            </FieldGroup>
          </FieldGroup>
        </form>
      </main>
    </div>
  )
}
