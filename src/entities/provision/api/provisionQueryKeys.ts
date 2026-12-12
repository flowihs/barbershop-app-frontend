
export const provisionQueryKeys = {
  all: ['provision'] as const,
  categories: ['provision', 'categories'] as const,
  topFive: () => ['provision', 'top-five'] as const,
  barberProvisions: (id: number) => ['provision', 'barber-provisions', id] as const,
}
