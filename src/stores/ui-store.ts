import { create } from 'zustand'

interface UiState {
  mobileMenuOpen: boolean
  scrolled: boolean
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
  setScrolled: (scrolled: boolean) => void
}

export const useUiStore = create<UiState>()((set) => ({
  mobileMenuOpen: false,
  scrolled: false,
  toggleMobileMenu: () =>
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  setScrolled: (scrolled) => set({ scrolled }),
}))
