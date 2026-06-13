const BACKEND_URL =
  'https://sisacad-enrollments-backend.vercel.app/restful/enrollment-certificate/'

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ detail: 'Metodo no permitido.' })
  }

  const cui = typeof request.query.cui === 'string' ? request.query.cui.trim() : ''
  const email = typeof request.query.email === 'string' ? request.query.email.trim() : ''
  const searchType = cui ? 'cui' : 'email'
  const searchValue = cui || email

  if (!searchValue) {
    return response.status(400).json({ detail: 'Ingresa un CUI o correo para buscar.' })
  }

  const backendUrl = new URL(BACKEND_URL)
  backendUrl.searchParams.set(searchType, searchValue)

  try {
    const backendResponse = await fetch(backendUrl)
    const body = await backendResponse.text()

    response.setHeader('Content-Type', backendResponse.headers.get('content-type') || 'application/json')
    response.setHeader('Cache-Control', 'no-store')
    return response.status(backendResponse.status).send(body)
  } catch {
    return response.status(502).json({ detail: 'No se pudo conectar con el backend.' })
  }
}
