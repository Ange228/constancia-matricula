<script setup lang="ts">
defineProps<{
  title: string
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 px-4 py-6"
      role="presentation"
      @click.self="$emit('close')"
    >
      <section
        aria-modal="true"
        class="w-full max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-xl"
        role="dialog"
      >
        <div class="flex items-start justify-between gap-4">
          <h2 class="text-lg font-bold text-slate-950">{{ title }}</h2>
          <button
            aria-label="Cerrar modal"
            class="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-cyan-100"
            type="button"
            @click="$emit('close')"
          >
            x
          </button>
        </div>

        <div class="mt-3">
          <slot />
        </div>

        <div class="mt-5 flex justify-end">
          <slot name="actions" />
        </div>
      </section>
    </div>
  </Teleport>
</template>
