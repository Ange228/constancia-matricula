<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'danger' | 'info'
  }>(),
  {
    variant: 'info',
  },
)
</script>

<template>
  <p
    :class="[
      'rounded-lg border px-4 py-3 text-sm font-semibold',
      variant === 'danger'
        ? 'border-red-200 bg-red-50 text-red-700'
        : 'border-cyan-200 bg-cyan-50 text-cyan-800',
    ]"
  >
    <slot />
  </p>
</template>
