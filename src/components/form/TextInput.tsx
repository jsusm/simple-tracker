import { useFieldContext } from '#/hooks/form-context'
import type { ComponentProps } from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field'
import { Input } from '../ui/input'

export function TextField({ label, description, ...props }: ComponentProps<typeof Input> & { label: string, description: string }) {
  // The `Field` infers that it should have a `value` type of `string`
  const field = useFieldContext<string>()
  return (
    <Field>
      <FieldLabel>
        {label}
      </FieldLabel>
      <FieldDescription>{description}</FieldDescription>
      <Input {...props} value={field.state.value} onChange={e => field.handleChange(e.target.value)} />
      {!field.state.meta.isValid && !field.state.meta.isPristine ? (
        <FieldError errors={field.state.meta.errors} />
      ) : null}
    </Field>
  )
}
