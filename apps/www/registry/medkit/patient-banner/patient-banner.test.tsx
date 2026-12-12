import { render, screen, within } from '@testing-library/react'
import { PatientBanner } from './patient-banner'

const now = new Date('2026-12-12T00:00:00Z')

describe('PatientBanner', () => {
  it('shows identity, MRN, date of birth and age', () => {
    render(
      <PatientBanner
        now={now}
        patient={{
          name: 'Maria Clara Santos',
          mrn: 'MRN-00042',
          dateOfBirth: '1990-04-12',
          sex: 'female',
        }}
      />,
    )
    const region = screen.getByRole('region', { name: 'Patient Maria Clara Santos' })
    expect(within(region).getByRole('heading', { name: 'Maria Clara Santos' })).toBeInTheDocument()
    expect(within(region).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(region).getByText('12 Apr 1990')).toBeInTheDocument()
    expect(within(region).getByText('(36 y)')).toBeInTheDocument()
    expect(within(region).getByText('female')).toBeInTheDocument()
    expect(within(region).queryByRole('list', { name: 'Allergies' })).not.toBeInTheDocument()
  })

  it('lists allergies as destructive badges', () => {
    render(
      <PatientBanner
        now={now}
        patient={{
          name: 'Juan Dela Cruz',
          mrn: '1',
          dateOfBirth: '1980-01-01',
          allergies: ['Penicillin', 'Latex'],
        }}
      />,
    )
    const list = screen.getByRole('list', { name: 'Allergies' })
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(['Penicillin', 'Latex'])
  })

  it('says so when there are no known allergies', () => {
    render(
      <PatientBanner
        now={now}
        patient={{ name: 'A B', mrn: '1', dateOfBirth: '2000-01-01', allergies: [] }}
      />,
    )
    expect(screen.getByText('No known allergies')).toBeInTheDocument()
  })

  it('renders actions', () => {
    render(
      <PatientBanner
        now={now}
        patient={{ name: 'A B', mrn: '1', dateOfBirth: '2000-01-01' }}
        actions={<button type="button">Edit</button>}
      />,
    )
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
  })
})
