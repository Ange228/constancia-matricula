<script setup lang="ts">
import { CheckCircle2 } from '@lucide/vue'
import type { EnrollmentCertificate } from '@/types/enrollmentCertificate'

defineProps<{
  certificates: EnrollmentCertificate[]
}>()
</script>

<template>
  <section class="mt-[18px] overflow-hidden rounded-lg border border-[#dfe5ee] bg-white">
    <div
      class="flex items-center justify-between gap-4 border-b border-[#dfe5ee] px-[22px] py-5 max-[560px]:flex-col max-[560px]:items-start"
    >
      <div>
        <p class="mb-2 text-xs font-extrabold uppercase tracking-normal text-[#115e59]">
          JSON anidado
        </p>
        <h2 class="text-[1.6rem] font-black leading-[1.08] text-[#182033]">
          Cursos matriculados
        </h2>
      </div>
      <span
        class="inline-flex min-h-[34px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#d9f3ef] px-3 text-[0.86rem] font-black text-[#115e59]"
      >
        <CheckCircle2 :size="16" />
        Solo lectura GET
      </span>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[900px] border-collapse">
        <thead>
          <tr>
            <th
              v-for="heading in [
                'Código',
                'Curso',
                'Año / semestre',
                'Grupo',
                'Laboratorio',
                'Docente',
                'Créditos',
              ]"
              :key="heading"
              class="border-b border-[#dfe5ee] bg-slate-50 px-4 py-[15px] text-left align-top text-[0.78rem] font-black uppercase text-[#607089]"
            >
              {{ heading }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="certificate in certificates" :key="certificate.id">
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              {{ certificate.workload.course.code }}
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              <strong class="block font-extrabold">{{ certificate.workload.course.name }}</strong>
              <span class="mt-1 block text-sm text-[#607089]">
                {{ certificate.workload.course.acronym }}
              </span>
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              {{ certificate.workload.course.year_display }} ·
              {{ certificate.workload.course.semester_display }}
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              {{ certificate.workload.group }}
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              {{ certificate.workload.laboratory }}
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              <strong class="block font-extrabold">
                {{ certificate.workload.teacher.full_name }}
              </strong>
              <span class="mt-1 block text-sm text-[#607089]">
                {{ certificate.workload.teacher.email ?? 'Sin correo registrado' }}
              </span>
            </td>
            <td class="border-b border-[#dfe5ee] px-4 py-[15px] align-top text-[#182033]">
              {{ certificate.workload.course.credits }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
