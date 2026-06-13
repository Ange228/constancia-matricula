<script setup lang="ts">
defineProps<{
  title: string
  message: string
}>()
</script>

<template>
  <section class="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
    <h2 class="text-lg font-bold text-slate-950">{{ title }}</h2>
    <p class="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">{{ message }}</p>
  </section>
</template>
