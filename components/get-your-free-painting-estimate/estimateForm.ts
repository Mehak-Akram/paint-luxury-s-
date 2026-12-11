export interface EstimateFormData {
  fullName: string
  email: string
  phone: string
  service: string
  projectDetails: string
}

export const EMPTY_ESTIMATE_FORM: EstimateFormData = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  projectDetails: '',
}

export const paintingServices: string[] = [
  'Interior Painting',
  'Exterior Painting',
  'Residential Painting',
  'Commercial Painting',
  'Cabinet Painting',
  'Decorative Finishes',
]

export type EstimateSubmitHandler = (data: EstimateFormData) => Promise<void>

export async function submitEstimateRequest(data: EstimateFormData): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_ESTIMATE_ENDPOINT

  if (!endpoint) {
    throw new Error(
      'No backend is configured. Set NEXT_PUBLIC_ESTIMATE_ENDPOINT or provide an onSubmit handler to send this request. Nothing was sent.'
    )
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}.`)
  }
}
