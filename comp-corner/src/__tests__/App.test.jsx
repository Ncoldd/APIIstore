import { render } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from '../App'


const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn()
}

beforeEach(() => {
  vi.stubGlobal('localStorage', localStorageMock)
  localStorageMock.getItem.mockReset()
  localStorageMock.setItem.mockReset()
})

it('loads cart from localStorage on render', () => {
  localStorage.getItem.mockReturnValue(
    JSON.stringify([{ id: 1, name: 'Test', price: 10 }])
  )

  render(<App />)

  expect(localStorage.getItem).toHaveBeenCalledWith('cart')
})

it('saves cart to localStorage when cart changes', () => {
  localStorage.getItem.mockReturnValue(JSON.stringify([]))

  render(<App />)

  expect(localStorage.setItem).toHaveBeenCalled()
})

/*
Tests use Vitest per project configuration,
despite instructions referencing Jest
*/