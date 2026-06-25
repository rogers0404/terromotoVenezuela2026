import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Profile, MissingPerson, FoundPerson, SafeCheckin } from '@/types'

interface AppState {
  profile: Profile | null
  setProfile: (p: Profile | null) => void

  // Offline queue
  offlineQueue: Array<{ type: string; data: unknown; timestamp: number }>
  addToOfflineQueue: (item: { type: string; data: unknown }) => void
  clearOfflineQueue: () => void

  // Counts for dashboard
  missingCount: number
  foundCount: number
  setMissingCount: (n: number) => void
  setFoundCount: (n: number) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),

      offlineQueue: [],
      addToOfflineQueue: (item) =>
        set((s) => ({
          offlineQueue: [...s.offlineQueue, { ...item, timestamp: Date.now() }],
        })),
      clearOfflineQueue: () => set({ offlineQueue: [] }),

      missingCount: 0,
      foundCount: 0,
      setMissingCount: (missingCount) => set({ missingCount }),
      setFoundCount: (foundCount) => set({ foundCount }),
    }),
    { name: 'encuentrame-store' }
  )
)
