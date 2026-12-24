// Runs before every test file.
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest' // adds matchers like toBeInTheDocument()

afterEach(() => cleanup()); // remove what each test rendered, so tests can't see each other's pages
