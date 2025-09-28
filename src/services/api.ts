import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://api.frankfurter.app',
  timeout: 10_000,
})

export type Currencies = Record<string, string>
export type LatestResponse = {
  amount: number
  base: string
  date: string
  rates: Record<string, number>
}

export async function fetchCurrencies() {
  const { data } = await api.get<Currencies>('/currencies')
  return data
}

export async function fetchLatest(from: string, to?: string) {
  const params = to ? { from, to } : { from }
  const { data } = await api.get<LatestResponse>('/latest', { params })
  return data
}
