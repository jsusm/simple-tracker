import { useFieldContext } from '#/hooks/form-context'
import type { ComponentProps } from 'react'
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

export type SelectItem = { label: string, value: string }

export function SelectInput({ label, description, items, ...props }: ComponentProps<typeof Select> & { label: string, description: string, items: SelectItem[] }) {
  // The `Field` infers that it should have a `value` type of `string`
  const field = useFieldContext<string>()
  return (
    <Field>
      <FieldLabel>
        {label}
      </FieldLabel>
      <FieldDescription>{description}</FieldDescription>
      <Select {...props} value={field.state.value} onValueChange={v => field.handleChange(v)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map(item => (
              <SelectItem key={item.label} value={item.value} >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldError errors={field.state.meta.errors} />
    </Field>
  )
}
