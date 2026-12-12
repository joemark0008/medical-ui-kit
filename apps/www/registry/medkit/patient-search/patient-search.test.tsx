import { useState } from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { matchPatients, type Patient } from '@/lib/medkit'
import { PatientSearch, patientSearchVariants } from './patient-search'

// cmdk measures its list and scrolls the active row into view; jsdom has neither.
beforeAll(() => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', ResizeObserverStub)
  Element.prototype.scrollIntoView = vi.fn()
})

const now = new Date('2026-12-12T00:00:00Z')

// Fictional patients.
const maria: Patient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  status: 'active',
}
const andres: Patient = {
  id: 'p2',
  name: 'Andres Bonifacio',
  mrn: 'MRN-00007',
  dateOfBirth: '1975-11-30',
  sex: 'male',
  status: 'admitted',
}
const marcelo: Patient = {
  id: 'p3',
  name: 'Marcelo del Pilar',
  mrn: 'MRN-00420',
  dateOfBirth: '1988-08-30',
  sex: 'male',
}
const three = [maria, andres, marcelo]

const variants = ['default', 'plain', 'inline'] as const

const options = () => screen.getAllByRole('option')
const input = (name = 'Search patients') => screen.getByRole('combobox', { name })

describe('PatientSearch', () => {
  it('renders every result as a row with identity, MRN, date of birth and status', () => {
    render(<PatientSearch query="zz" results={three} now={now} />)
    const rows = options()
    expect(rows).toHaveLength(3)
    const first = rows[0]!
    expect(first).toHaveAttribute('data-slot', 'patient-search-result')
    expect(within(first).getByText('MS')).toBeInTheDocument()
    expect(within(first).getByText('Maria Clara Santos')).toHaveAttribute(
      'title',
      'Maria Clara Santos',
    )
    expect(within(first).getByText('Female · 36 y')).toBeInTheDocument()
    expect(first).toHaveTextContent('MRN MRN-00042')
    expect(within(first).getByText('MRN-00042')).toHaveClass('font-mono')
    expect(first).toHaveTextContent('DOB 12 Apr 1990')
    expect(within(first).getByText('Active')).toBeInTheDocument()
    expect(within(rows[2]!).queryByText(/Active|Admitted/)).not.toBeInTheDocument()
  })

  it('shows the raw date and no age when the date of birth is invalid', () => {
    render(<PatientSearch query="zz" results={[{ ...maria, dateOfBirth: 'unknown' }]} />)
    const row = options()[0]!
    expect(row).toHaveTextContent('DOB unknown')
    expect(within(row).getByText('Female')).toBeInTheDocument()
  })

  it('labels the search and shows the placeholder', () => {
    const { rerender } = render(<PatientSearch query="zz" results={[]} />)
    expect(input()).toHaveAttribute('placeholder', 'Search by name or MRN')
    expect(screen.getByRole('listbox', { name: 'Search patients' })).toBeInTheDocument()
    rerender(<PatientSearch query="zz" results={[]} label="Find patient" placeholder="Name" />)
    expect(input('Find patient')).toHaveAttribute('placeholder', 'Name')
  })

  it('reports every keystroke and renders what the consumer passes back', async () => {
    const user = userEvent.setup()
    const onQueryChange = vi.fn()
    function Harness() {
      const [query, setQuery] = useState('')
      return (
        <PatientSearch
          query={query}
          onQueryChange={(q) => {
            onQueryChange(q)
            setQuery(q)
          }}
          results={matchPatients(three, query)}
          now={now}
        />
      )
    }
    render(<Harness />)
    expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()
    await user.type(input(), 'mar')
    expect(onQueryChange.mock.calls.map((c) => c[0])).toEqual(['m', 'ma', 'mar'])
    expect(options().map((o) => o.textContent)).toEqual([
      expect.stringContaining('Maria Clara Santos'),
      expect.stringContaining('Marcelo del Pilar'),
    ])
    await user.clear(input())
    expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()
  })

  it('works uncontrolled from defaultQuery', async () => {
    const user = userEvent.setup()
    const onQueryChange = vi.fn()
    render(<PatientSearch defaultQuery="ma" results={three} onQueryChange={onQueryChange} />)
    expect(input()).toHaveValue('ma')
    await user.type(input(), 'r')
    expect(input()).toHaveValue('mar')
    expect(onQueryChange).toHaveBeenLastCalledWith('mar')
  })

  it('marks the matched stretch of the name and MRN, literally and case-insensitively', () => {
    const { rerender } = render(<PatientSearch query="SANT" results={[maria]} />)
    let marks = screen.getAllByText('Sant', { selector: 'mark' })
    expect(marks).toHaveLength(1)
    expect(marks[0]).toHaveAttribute('data-slot', 'patient-search-match')
    expect(options()[0]).toHaveTextContent('Maria Clara Santos')

    rerender(<PatientSearch query="n-0004" results={[maria]} />)
    marks = screen.getAllByText('N-0004', { selector: 'mark' })
    expect(marks).toHaveLength(1)
    expect(options()[0]).toHaveTextContent('MRN-00042')

    rerender(<PatientSearch query="(.*" results={[{ ...maria, name: 'Ana (.*) Cruz' }]} />)
    expect(screen.getByText('(.*', { selector: 'mark' })).toBeInTheDocument()

    rerender(<PatientSearch query="zz" results={[maria]} />)
    expect(document.querySelector('mark')).toBeNull()
  })

  it('does not mark anything when highlight is off', () => {
    render(<PatientSearch query="sant" results={[maria]} highlight={false} />)
    expect(document.querySelector('mark')).toBeNull()
    expect(screen.getByText('Maria Clara Santos')).toBeInTheDocument()
  })

  it('moves through the rows with the arrow keys and picks with Enter', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PatientSearch query="zz" results={three} onSelect={onSelect} now={now} />)
    const box = input()
    await user.click(box)
    await user.keyboard('{ArrowDown}')
    expect(options()[1]).toHaveAttribute('aria-selected', 'true')
    expect(box).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenLastCalledWith(andres)

    await user.keyboard('{ArrowUp}')
    expect(options()[0]).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(maria)
  })

  it('picks with a click', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PatientSearch query="zz" results={three} onSelect={onSelect} now={now} />)
    await user.click(screen.getByText('Marcelo del Pilar'))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenLastCalledWith(marcelo)
  })

  it('keeps duplicate names apart by id and does not break without onSelect', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const twin = { ...maria, id: 'p9', mrn: 'MRN-00099' }
    const { rerender } = render(
      <PatientSearch query="zz" results={[maria, twin]} onSelect={onSelect} />,
    )
    expect(options()).toHaveLength(2)
    await user.click(screen.getByText('MRN-00099'))
    expect(onSelect).toHaveBeenLastCalledWith(twin)

    rerender(<PatientSearch query="zz" results={[maria, twin]} />)
    await user.click(input())
    await user.keyboard('{Enter}')
    expect(options()).toHaveLength(2)
  })

  it('asks for more characters below minLength, after trimming, and 0 disables the hint', () => {
    const { rerender } = render(<PatientSearch query=" a " results={three} />)
    expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()
    expect(screen.queryByRole('option')).not.toBeInTheDocument()

    rerender(<PatientSearch query="ab" results={three} minLength={3} />)
    expect(screen.getByText('Type at least 3 characters')).toBeInTheDocument()

    rerender(<PatientSearch query="" results={three} minLength={1} />)
    expect(screen.getByText('Type at least 1 character')).toBeInTheDocument()

    rerender(<PatientSearch query="" results={three} minLength={0} />)
    expect(screen.queryByText(/Type at least/)).not.toBeInTheDocument()
    expect(options()).toHaveLength(3)
  })

  it('shows placeholder rows and a busy marker while loading', () => {
    render(<PatientSearch query="ma" results={[]} loading loadingRows={2} />)
    const root = screen.getByRole('status', { name: '' }).closest('[data-slot="patient-search"]')
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('Searching')
    expect(document.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0)
    expect(screen.queryByText('No patients match')).not.toBeInTheDocument()
    expect(screen.queryByText(/Type at least/)).not.toBeInTheDocument()
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('says when nothing matches, in its own or the consumer words', () => {
    const { rerender } = render(<PatientSearch query="zz" results={[]} />)
    expect(screen.getByText('No patients match')).toHaveAttribute(
      'data-slot',
      'patient-search-empty',
    )
    rerender(<PatientSearch query="zz" results={[]} emptyMessage="Nobody by that name" />)
    expect(screen.getByText('Nobody by that name')).toBeInTheDocument()
  })

  it('caps the rows at maxResults and counts the rest', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({
      ...maria,
      id: `m${i}`,
      mrn: `MRN-1000${i}`,
    }))
    const { rerender } = render(<PatientSearch query="mrn" results={many} />)
    expect(options()).toHaveLength(8)
    const more = screen.getByText('2 more, refine your search')
    expect(more).toHaveAttribute('data-slot', 'patient-search-more')
    expect(more).not.toHaveAttribute('role')

    rerender(<PatientSearch query="mrn" results={many} maxResults={10} />)
    expect(options()).toHaveLength(10)
    expect(screen.queryByText(/more, refine/)).not.toBeInTheDocument()

    rerender(<PatientSearch query="mrn" results={many} maxResults={0} />)
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
    expect(screen.getByText('10 more, refine your search')).toBeInTheDocument()
  })

  it('lists recent patients under a heading while the query is empty', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(
      <PatientSearch query="" results={[]} recent={[andres, maria]} onSelect={onSelect} />,
    )
    const group = screen.getByRole('group', { name: 'Recent' })
    expect(within(group).getAllByRole('option')).toHaveLength(2)
    expect(screen.queryByText(/Type at least/)).not.toBeInTheDocument()
    await user.click(within(group).getByText('Maria Clara Santos'))
    expect(onSelect).toHaveBeenLastCalledWith(maria)

    rerender(<PatientSearch query="a" results={[]} recent={[andres, maria]} />)
    expect(screen.queryByRole('group', { name: 'Recent' })).not.toBeInTheDocument()
    expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()

    rerender(<PatientSearch query="an" results={[marcelo]} recent={[andres, maria]} />)
    expect(screen.queryByRole('group', { name: 'Recent' })).not.toBeInTheDocument()
    expect(options()).toHaveLength(1)
  })

  it('replaces the row body with renderResult and still picks', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <PatientSearch
        query="zz"
        results={[maria]}
        onSelect={onSelect}
        renderResult={(p) => <em>{p.mrn} custom</em>}
      />,
    )
    expect(screen.queryByText('Maria Clara Santos')).not.toBeInTheDocument()
    await user.click(screen.getByText('MRN-00042 custom'))
    expect(onSelect).toHaveBeenLastCalledWith(maria)
  })

  it('drops the avatar and date of birth when dense', () => {
    render(<PatientSearch query="zz" results={[maria]} dense now={now} />)
    const row = options()[0]!
    expect(row.closest('[data-slot="patient-search"]')).toHaveAttribute('data-dense', 'true')
    expect(within(row).queryByText('MS')).not.toBeInTheDocument()
    expect(row).not.toHaveTextContent('DOB')
    expect(within(row).getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(row).getByText('Female · 36 y')).toBeInTheDocument()
    expect(within(row).getByText('MRN-00042')).toBeInTheDocument()
  })

  it('exposes the look as data attributes and classes, framed by default', () => {
    const root = () => input().closest('[data-slot="patient-search"]')
    const { rerender } = render(<PatientSearch query="zz" results={[maria]} />)
    expect(root()).toHaveAttribute('data-variant', 'default')
    expect(root()).not.toHaveAttribute('data-dense')
    expect(root()).toHaveClass('border', 'bg-card')

    rerender(<PatientSearch query="zz" results={[maria]} variant="plain" className="w-80" />)
    expect(root()).toHaveAttribute('data-variant', 'plain')
    expect(root()).not.toHaveClass('border')
    expect(root()).toHaveClass('w-80')

    rerender(<PatientSearch query="zz" results={[maria]} variant="inline" />)
    expect(root()).toHaveAttribute('data-variant', 'inline')
    expect(root()).not.toHaveClass('border')
    expect(screen.getByRole('listbox')).toHaveClass('absolute')
  })

  it('keeps the inline list hidden until there is a query or a search is running', () => {
    const { rerender } = render(
      <PatientSearch query="" results={[]} recent={[maria]} variant="inline" />,
    )
    expect(input()).toBeInTheDocument()
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

    rerender(<PatientSearch query="m" results={[]} recent={[maria]} variant="inline" />)
    expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()

    rerender(<PatientSearch query="" results={[]} variant="inline" loading />)
    expect(screen.getByRole('status')).toHaveTextContent('Searching')
  })

  it('keeps the same rows and states in every variant', async () => {
    for (const variant of variants) {
      const user = userEvent.setup()
      const onSelect = vi.fn()
      const { rerender, unmount } = render(
        <PatientSearch
          query="zz"
          results={three}
          onSelect={onSelect}
          variant={variant}
          now={now}
          maxResults={2}
        />,
      )
      expect(options()).toHaveLength(2)
      expect(screen.getByText('1 more, refine your search')).toBeInTheDocument()
      expect(screen.getByText('Female · 36 y')).toBeInTheDocument()
      await user.click(input())
      await user.keyboard('{ArrowDown}{Enter}')
      expect(onSelect).toHaveBeenLastCalledWith(andres)

      rerender(<PatientSearch query="zz" results={[]} variant={variant} />)
      expect(screen.getByText('No patients match')).toBeInTheDocument()
      rerender(<PatientSearch query="z" results={[]} variant={variant} />)
      expect(screen.getByText('Type at least 2 characters')).toBeInTheDocument()
      rerender(<PatientSearch query="zz" results={[]} variant={variant} loading />)
      expect(screen.getByRole('status')).toHaveTextContent('Searching')
      unmount()
    }
  })

  it('exports the variant classes for consumers composing their own wrapper', () => {
    expect(patientSearchVariants({ variant: 'default' })).toContain('border')
    expect(patientSearchVariants({ variant: 'plain' })).not.toContain('border')
    expect(patientSearchVariants({ variant: 'inline' })).toContain('overflow-visible')
  })
})
