const BACKEND_URL =
  'https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/'

export async function handler(event) {
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers: { Allow: 'GET' },
      body: JSON.stringify({ detail: 'Metodo no permitido.' }),
    }
  }

  const { cui = '', email = '' } = event.queryStringParameters || {}
  const cleanCui = cui.trim()
  const cleanEmail = email.trim()
  const searchType = cleanCui ? 'cui' : 'email'
  const searchValue = cleanCui || cleanEmail

  if (!searchValue) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ detail: 'Ingresa un CUI o correo para buscar.' }),
    }
  }

  const backendUrl = new URL(BACKEND_URL)
  backendUrl.searchParams.set(searchType, searchValue)

  try {
    const backendResponse = await fetch(backendUrl)
    const body = await backendResponse.text()

    return {
      statusCode: backendResponse.status,
      headers: {
        'Content-Type': backendResponse.headers.get('content-type') || 'application/json',
        'Cache-Control': 'no-store',
      },
      body,
    }
  } catch {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ detail: 'No se pudo conectar con el backend.' }),
    }
  }
}
