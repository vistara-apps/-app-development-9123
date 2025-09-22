import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock fetch for testing
global.fetch = vi.fn()