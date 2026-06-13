<script setup lang="ts">
import { Mail } from '@lucide/vue'
import CertificateCourseTable from '@/components/CertificateCourseTable.vue'
import CertificateSearchForm from '@/components/CertificateSearchForm.vue'
import CertificateStudentSummary from '@/components/CertificateStudentSummary.vue'
import ErrorModal from '@/components/ErrorModal.vue'
import { useEnrollmentCertificates } from '@/composables/useEnrollmentCertificates'

const {
  canSearch,
  certificates,
  clearError,
  endpointUrl,
  error,
  formattedDate,
  hasSearched,
  loading,
  queryLabel,
  searchCertificates,
  searchType,
  searchValue,
  student,
  totalCredits,
} = useEnrollmentCertificates()
</script>

<template>
  <main
    class="mx-auto min-h-screen w-[min(1180px,calc(100%-32px))] py-8 max-[560px]:w-[min(100%-20px,1180px)] max-[560px]:py-2.5"
  >
    <section
      class="grid items-end gap-7 rounded-lg bg-[linear-gradient(135deg,rgba(24,32,51,0.92),rgba(15,118,110,0.86)),url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center p-8 text-white shadow-[0_18px_50px_rgba(25,35,56,0.12)] [grid-template-columns:minmax(0,1fr)_minmax(320px,440px)] max-[900px]:grid-cols-1 max-[560px]:p-5"
    >
      <div>
        <p class="mb-2 text-xs font-extrabold uppercase tracking-normal">Sistema académico</p>
        <h1 class="max-w-[720px] text-[clamp(2.1rem,6vw,4.7rem)] font-black leading-[1.08]">
          Constancia de matrícula
        </h1>
        <p class="mt-[18px] max-w-[650px] text-[1.06rem] text-white/90">
          Consulta de cursos matriculados consumiendo datos JSON anidados desde una API REST de
          Django REST Framework.
        </p>
      </div>

      <CertificateSearchForm
        v-model:search-type="searchType"
        v-model:search-value="searchValue"
        :can-search="canSearch"
        :label="queryLabel"
        :loading="loading"
        @submit="searchCertificates"
      />
    </section>

    <ErrorModal v-if="error" :message="error" @close="clearError" />

    <CertificateStudentSummary
      v-if="student"
      :student="student"
      :course-count="certificates.length"
      :total-credits="totalCredits"
      :created-label="formattedDate"
    />

    <CertificateCourseTable v-if="certificates.length" :certificates="certificates" />

    <section
      v-if="hasSearched"
      class="mt-[18px] rounded-lg border border-[#dfe5ee] bg-white px-[18px] py-4"
    >
      <div class="flex items-start gap-3">
        <Mail :size="20" class="shrink-0 text-[#b45309]" />
        <div>
          <span class="block text-[0.84rem] font-extrabold uppercase text-[#607089]">
            Endpoint REST consumido
          </span>
          <a
            :href="endpointUrl"
            class="break-words text-[#115e59]"
            target="_blank"
            rel="noreferrer"
          >
            {{ endpointUrl }}
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
