<script setup lang="ts" generic="TValue extends string">
export interface SelectOption<TValue extends string> {
  label: string
  value: TValue
}

const model = defineModel<TValue>({ required: true })

defineProps<{
  options: SelectOption<TValue>[]
}>()
</script>

<template>
  <select
    v-model="model"
    class="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>
