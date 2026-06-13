<script setup lang="ts">
import { BookOpen, CalendarClock, GraduationCap, UserRound } from '@lucide/vue'
import type { Student } from '@/types/enrollmentCertificate'

defineProps<{
  createdLabel: string
  student: Student
  courseCount: number
  totalCredits: number
}>()
</script>

<template>
  <section
    class="mt-[18px] grid grid-cols-[1.5fr_repeat(3,1fr)] gap-3.5 max-[900px]:grid-cols-1"
    aria-label="Resumen de estudiante"
  >
    <article
      class="flex min-h-[122px] items-start gap-3.5 rounded-lg border border-[#dfe5ee] bg-white p-[18px]"
    >
      <UserRound :size="24" class="shrink-0 text-[#0f766e]" />
      <div>
        <span class="block text-[0.84rem] font-extrabold uppercase text-[#607089]">
          Estudiante
        </span>
        <strong class="mt-1 block text-xl font-black leading-tight text-[#182033]">
          {{ student.full_name }}
        </strong>
        <small class="mt-1.5 block text-[#607089]">CUI {{ student.cui }} · {{ student.email }}</small>
      </div>
    </article>

    <article
      class="flex min-h-[122px] items-start gap-3.5 rounded-lg border border-[#dfe5ee] bg-white p-[18px]"
    >
      <BookOpen :size="24" class="shrink-0 text-[#0f766e]" />
      <div>
        <span class="block text-[0.84rem] font-extrabold uppercase text-[#607089]">Cursos</span>
        <strong class="mt-1 block text-xl font-black leading-tight text-[#182033]">
          {{ courseCount }}
        </strong>
        <small class="mt-1.5 block text-[#607089]">matrículas encontradas</small>
      </div>
    </article>

    <article
      class="flex min-h-[122px] items-start gap-3.5 rounded-lg border border-[#dfe5ee] bg-white p-[18px]"
    >
      <GraduationCap :size="24" class="shrink-0 text-[#0f766e]" />
      <div>
        <span class="block text-[0.84rem] font-extrabold uppercase text-[#607089]">
          Créditos
        </span>
        <strong class="mt-1 block text-xl font-black leading-tight text-[#182033]">
          {{ totalCredits.toFixed(2) }}
        </strong>
        <small class="mt-1.5 block text-[#607089]">créditos registrados</small>
      </div>
    </article>

    <article
      class="flex min-h-[122px] items-start gap-3.5 rounded-lg border border-[#dfe5ee] bg-white p-[18px]"
    >
      <CalendarClock :size="24" class="shrink-0 text-[#0f766e]" />
      <div>
        <span class="block text-[0.84rem] font-extrabold uppercase text-[#607089]">Emisión</span>
        <strong class="mt-1 block text-xl font-black leading-tight text-[#182033]">
          {{ createdLabel }}
        </strong>
        <small class="mt-1.5 block text-[#607089]">fecha del registro</small>
      </div>
    </article>
  </section>
</template>
