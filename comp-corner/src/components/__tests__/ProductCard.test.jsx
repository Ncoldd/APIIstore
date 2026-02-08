import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ProductCard from '../ProductCard'

describe('ProductCard', () => {
  it('calls addToCart when button is clicked', () => {
    const mockAddToCart = vi.fn()

    const product = {
      id: 1,
      name: 'Test Product',
      price: 9.99
    }

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
      />
    )

    fireEvent.click(
      screen.getByRole('button', { name: /add to cart/i })
    )

    expect(mockAddToCart).toHaveBeenCalledWith(product)
  })
})
