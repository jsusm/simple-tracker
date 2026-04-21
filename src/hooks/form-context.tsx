import { createFormHookContexts } from '@tanstack/react-form-start'

// export useFieldContext for use in your custom components
export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()
