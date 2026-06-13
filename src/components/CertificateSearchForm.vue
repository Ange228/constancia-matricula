<script setup lang="ts">
import { Check, RefreshCcw, Search } from '@lucide/vue'
import type { SearchType } from '@/types/enrollmentCertificate'

const searchType = defineModel<SearchType>('searchType', { required: true })
const searchValue = defineModel<string>('searchValue', { required: true })

defineProps<{
  canSearch: boolean
  label: string
  loading: boolean
}>()

defineEmits<{
  submit: []
}>()
</script>

<template>
  <form
    class="rounded-lg border border-white/75 bg-white p-5 text-[#182033] shadow-[0_18px_36px_rgba(8,24,45,0.18)]"
    @submit.prevent="$emit('submit')"
  >
    <div
      class="mb-[18px] grid grid-cols-2 gap-2 rounded-lg border border-[#d7e1ec] bg-white p-[5px]"
      aria-label="Tipo de búsqueda"
    >
      <button
        type="button"
        :class="[
          'relative min-h-[42px] rounded-md border-2 border-transparent bg-[#0f766e] px-9 font-extrabold text-white transition hover:bg-[#115e59] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-200/70',
          searchType === 'cui'
            ? 'border-white shadow-[0_0_0_3px_rgba(20,184,166,0.45),0_8px_18px_rgba(15,118,110,0.25)] ring-2 ring-[#5eead4]'
            : 'opacity-85',
        ]"
        @click="searchType = 'cui'"
      >
        <Check
          v-if="searchType === 'cui'"
          :size="16"
          class="absolute left-3 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        CUI
      </button>
      <button
        type="button"
        :class="[
          'relative min-h-[42px] rounded-md border-2 border-transparent bg-[#0f766e] px-9 font-extrabold text-white transition hover:bg-[#115e59] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-200/70',
          searchType === 'email'
            ? 'border-white shadow-[0_0_0_3px_rgba(20,184,166,0.45),0_8px_18px_rgba(15,118,110,0.25)] ring-2 ring-[#5eead4]'
            : 'opacity-85',
        ]"
        @click="searchType = 'email'"
      >
        <Check
          v-if="searchType === 'email'"
          :size="16"
          class="absolute left-3 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
        Email
      </button>
    </div>

    <label class="mb-2 block text-[0.86rem] font-extrabold text-[#607089]" for="search-value">
      {{ label }}
    </label>
    <div class="grid grid-cols-[minmax(0,1fr)_minmax(132px,auto)] gap-3 max-[560px]:grid-cols-1">
      <div
        class="flex min-h-12 min-w-0 items-center gap-2.5 rounded-lg border border-[#dfe5ee] bg-white px-3.5 text-[#607089] transition focus-within:border-[#0f766e] focus-within:shadow-[0_0_0_4px_rgba(15,118,110,0.14)]"
      >
        <Search :size="18" class="shrink-0" aria-hidden="true" />
        <input
          id="search-value"
          v-model.trim="searchValue"
          :placeholder="searchType === 'cui' ? 'Ingresa el CUI' : 'Ingresa el correo'"
          autocomplete="off"
          :type="searchType === 'email' ? 'email' : 'text'"
          class="w-full min-w-0 border-0 bg-transparent text-[#182033] outline-none placeholder:text-slate-400"
        />
      </div>
      <button
        class="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-0 bg-gradient-to-br from-[#0f766e] to-[#0e8791] px-[18px] font-black text-white shadow-[0_10px_18px_rgba(15,118,110,0.24)] transition hover:-translate-y-px hover:brightness-95 hover:shadow-[0_14px_24px_rgba(15,118,110,0.3)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-200/70 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 disabled:shadow-none max-[560px]:w-full"
        type="submit"
        :disabled="loading || !canSearch"
      >
        <RefreshCcw v-if="loading" :size="18" class="animate-spin" />
        <Search v-else :size="18" />
        <span>{{ loading ? 'Consultando' : 'Consultar' }}</span>
      </button>
    </div>
  </form>
</template>
