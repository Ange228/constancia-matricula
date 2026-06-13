import type {
  EnrollmentCertificateResponse,
  SearchType,
} from '@/types/enrollmentCertificate'

export const ENROLLMENT_CERTIFICATE_ENDPOINT = '/api/enrollment-certificate'

export class EnrollmentCertificateApiError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'EnrollmentCertificateApiError'
  }
}

export async function getEnrollmentCertificates(
  searchType: SearchType,
  searchValue: string,
): Promise<EnrollmentCertificateResponse> {
  const queryValue = searchValue.trim()

  if (!queryValue) {
    throw new EnrollmentCertificateApiError('Ingresa un CUI o correo para buscar.')
  }

  const url = new URL(ENROLLMENT_CERTIFICATE_ENDPOINT, window.location.origin)
  url.searchParams.set(searchType, queryValue)

  const response = await fetch(url)

  if (!response.ok) {
    throw new EnrollmentCertificateApiError(
      `No se pudo consultar la constancia. Estado HTTP: ${response.status}.`,
    )
  }

  return response.json() as Promise<EnrollmentCertificateResponse>
}
