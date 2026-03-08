import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,   // 5 min — data fresh rahega
      retry: 1,                    // Fail hone pe 1 baar retry
      refetchOnWindowFocus: false, // Window focus pe refetch nahi
    },
    mutations: {
      retry: 0,
    },
  },
})
