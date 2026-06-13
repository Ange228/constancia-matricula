import { computed, ref } from 'vue'
import {
  ENROLLMENT_CERTIFICATE_ENDPOINT,
  EnrollmentCertificateApiError,
  getEnrollmentCertificates,
} from '@/services/enrollmentCertificateApi'
import type {
  EnrollmentCertificate,
  SearchType,
  Student,
} from '@/types/enrollmentCertificate'

export function useEnrollmentCertificates() {
  const searchType = ref<SearchType>('cui')
  const searchValue = ref('')
  const certificates = ref<EnrollmentCertificate[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const hasSearched = ref(false)

  const student = computed<Student | null>(() => certificates.value.at(0)?.student ?? null)
  const canSearch = computed(() => searchValue.value.trim().length > 0)
  const queryLabel = computed(() =>
    searchType.value === 'cui' ? 'CUI' : 'Correo institucional',
  )
  const endpointUrl = computed(() => {
    const url = new URL(ENROLLMENT_CERTIFICATE_ENDPOINT, window.location.origin)
    url.searchParams.set(searchType.value, searchValue.value.trim())

    return url.toString()
  })
  const formattedDate = computed(() => {
    const created = certificates.value.at(0)?.created

    if (!created) {
      return 'Sin fecha'
    }

    return new Intl.DateTimeFormat('es-PE', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(created))
  })
  const totalCredits = computed(() =>
    certificates.value.reduce(
      (sum, certificate) => sum + Number(certificate.workload.course.credits),
      0,
    ),
  )

  async function searchCertificates(): Promise<void> {
    if (!canSearch.value) {
      error.value = 'Ingresa un CUI o correo para realizar la consulta.'
      hasSearched.value = true
      return
    }

    loading.value = true
    error.value = null
    hasSearched.value = true

    try {
      const data = await getEnrollmentCertificates(searchType.value, searchValue.value)
      certificates.value = data.results

      if (data.results.length === 0) {
        error.value = 'No se encontraron matriculas para la busqueda ingresada.'
      }
    } catch (caughtError) {
      certificates.value = []
      error.value =
        caughtError instanceof EnrollmentCertificateApiError || caughtError instanceof Error
          ? caughtError.message
          : 'Ocurrio un error inesperado al consultar la constancia.'
    } finally {
      loading.value = false
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    certificates,
    canSearch,
    clearError,
    endpointUrl,
    error,
    formattedDate,
    hasSearched,
    loading,
    searchCertificates,
    searchType,
    searchValue,
    student,
    queryLabel,
    totalCredits,
  }
}

