import { create } from 'zustand'
import { contactSchema } from '~/lib/schemas'
import { CONTACT_FORM_INITIAL } from '~/lib/constants'
import { submitContact } from '~/server/queries'

type ContactValues = {
  name: string
  email: string
  budget: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>

type ContactStatus = 'idle' | 'submitting' | 'success' | 'error'

interface ContactState {
  values: ContactValues
  errors: ContactErrors
  status: ContactStatus
  setField: (field: keyof ContactValues, value: string) => void
  submit: () => Promise<void>
  reset: () => void
}

export const useContactStore = create<ContactState>()((set, get) => ({
  values: { ...CONTACT_FORM_INITIAL },
  errors: {},
  status: 'idle',

  setField: (field, value) =>
    set((state) => ({
      values: { ...state.values, [field]: value },
      errors: { ...state.errors, [field]: undefined },
    })),

  submit: async () => {
    const { values, status } = get()
    if (status === 'submitting') return

    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      const errors: ContactErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactValues
        if (!errors[key]) errors[key] = issue.message
      }
      set({ errors })
      return
    }

    set({ status: 'submitting', errors: {} })
    try {
      await submitContact({ data: parsed.data })
      set({ status: 'success' })
    } catch (error) {
      console.error('Contact submission failed:', error)
      set({ status: 'error' })
    }
  },

  reset: () =>
    set({ values: { ...CONTACT_FORM_INITIAL }, errors: {}, status: 'idle' }),
}))
