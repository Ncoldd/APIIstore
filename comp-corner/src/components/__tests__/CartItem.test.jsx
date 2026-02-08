import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import CartItem from '../CartItem'

describe('CartItem', () => {
  it('renders item and calls remove on click', () => {
    const mockRemove = vi.fn()

    const item = {
      id: 1,
      name: 'Test Item',
      price: 5.99
    }

    render(
      <CartItem
        item={item}
        onRemove={mockRemove}
      />
    )

    expect(screen.getByText('Test Item')).toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: /remove/i })
    )

    expect(mockRemove).toHaveBeenCalledWith(item.id)
  })
})
