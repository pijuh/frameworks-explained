// Your turn: save this as src/OrderForm.test.jsx in react-receipt.
// Test OrderForm: type "No onions" into the Special request box, click "Save request",
// then expect "Last request: No onions" on the page, and the request box to be empty again.
import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import OrderForm from './OrderForm.jsx'
