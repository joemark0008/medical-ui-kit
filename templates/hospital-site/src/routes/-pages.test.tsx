import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  await router.load()
}

const pages: [string, string | RegExp][] = [
  ['/', /Care for every emergency/],
  ['/departments', 'Departments'],
  ['/departments/heart-and-vascular', 'Heart & vascular'],
  ['/doctors', 'Find a doctor'],
  ['/doctors/ana-reyes', 'Dr. Ana Reyes'],
  ['/patients-visitors', 'Visiting hours and admissions'],
  ['/insurance', 'Insurance accepted'],
  ['/faq', 'Questions'],
  ['/locations', 'Locations'],
  ['/emergency', /In an emergency/],
  ['/appointments', 'Request an appointment'],
  ['/news', 'News'],
  ['/news/new-dialysis-unit-opens', /dialysis unit/],
  ['/contact', 'Contact'],
]

describe.each(pages)('%s', (path, heading) => {
  it('renders its heading inside the layout', async () => {
    await renderAt(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Emergency' })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})

it('lists the doctors once the data layer answers', async () => {
  await renderAt('/doctors')
  expect(await screen.findByText('Dr. Ana Reyes')).toBeInTheDocument()
})

it('shows the department services and doctors', async () => {
  await renderAt('/departments/childrens-health')
  expect(
    await screen.findByRole('heading', { level: 1, name: "Children's health" }),
  ).toBeInTheDocument()
  expect(screen.getByText('Dr. Carmen Dizon')).toBeInTheDocument()
})

it('shows a not-found page inside the layout', async () => {
  await renderAt('/nowhere')
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeInTheDocument()
  expect(screen.getByRole('banner')).toBeInTheDocument()
})
