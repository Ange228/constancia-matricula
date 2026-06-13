<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
}>()
</script>

<template>
  <div class="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
    <p class="text-2xl font-bold text-slate-950">{{ value }}</p>
    <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">{{ label }}</p>
  </div>
</template>
