import { createFormHook } from '@tanstack/react-form-start'
import { fieldContext, formContext } from './form-context'
import { TextField } from '#/components/form/TextInput'
import { SelectInput } from '#/components/form/SelectInput'
import { QualitativeLabelsInput } from '#/components/form/QualitativeLabelsInput'

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  // We'll learn more about these options later
  fieldComponents: {TextField, SelectInput, QualitativeLabelsInput},
  formComponents: {},
})
