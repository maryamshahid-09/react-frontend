import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App component', () => {
  it('shows the assignment heading', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /Cloud Computing Assignment - Maryam/i })
    ).toBeInTheDocument()
  })

  it('shows the course line', () => {
    render(<App />)
    expect(screen.getByText(/CNS 303/i)).toBeInTheDocument()
  })
})
