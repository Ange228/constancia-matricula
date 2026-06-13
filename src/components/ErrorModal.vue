<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'

defineProps<{
  message: string
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <BaseModal title="No se pudo completar la consulta" @close="$emit('close')">
    <p class="text-sm leading-6 text-slate-600">{{ message }}</p>

    <template #actions>
      <BaseButton type="button" @click="$emit('close')">Entendido</BaseButton>
    </template>
  </BaseModal>
</template>
