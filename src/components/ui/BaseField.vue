<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <label class="grid gap-2 text-sm font-semibold text-slate-700">
    {{ label }}
    <slot />
  </label>
</template>
