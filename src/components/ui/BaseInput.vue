<script setup lang="ts">
const model = defineModel<string>({ required: true })

withDefaults(
  defineProps<{
    placeholder?: string
    type?: 'email' | 'text'
  }>(),
  {
    placeholder: '',
    type: 'text',
  },
)
</script>

<template>
  <input
    v-model.trim="model"
    :type="type"
    :placeholder="placeholder"
    class="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
  />
</template>
