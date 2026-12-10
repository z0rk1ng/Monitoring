import { render, screen } from '@testing-library/react'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import App from './App'

global.fetch = vi.fn()

describe('Monitoring App', () => {
  beforeEach(() => {
    fetch.mockResolvedValue({ ok: true, json: () => Promise.resolve([]) })
  })

  test('отображает заголовок', () => {
    render(<App />)
    expect(screen.getByText(/Управление ПО/i)).toBeInTheDocument()
  })

  test('показывает сообщение об отсутствии данных', async () => {
    render(<App />)
    expect(await screen.findByText(/Данных пока нет/i)).toBeInTheDocument()
  })
})