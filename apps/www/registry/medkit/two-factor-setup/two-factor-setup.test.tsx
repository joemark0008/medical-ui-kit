import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { TwoFactorSetupForm, twoFactorSetupVariants } from './two-factor-setup'

// input-otp tracks the caret with document.elementFromPoint, which jsdom lacks.
beforeAll(() => {
  document.elementFromPoint ??= () => null
})

// Fictional values, not a real secret.
const setup = {
  secret: 'JBSW Y3DP EHPK 3PXP',
  qrCodeUrl: 'data:image/png;base64,AAAA',
  account: 'MedKit (l.magsaysay)',
  recoveryCodes: ['a1b2-c3d4', 'e5f6-g7h8', 'i9j0-k1l2', 'm3n4-o5p6'],
}

describe('TwoFactorSetupForm', () => {
  it('is a region with ordered steps, the QR code, the account and the key', () => {
    render(<TwoFactorSetupForm setup={setup} onVerify={() => {}} />)
    const region = screen.getByRole('region', { name: 'Turn on two-step sign-in' })
    expect(region).toHaveAttribute('data-slot', 'two-factor-setup')
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('listitem')
    expect(steps.map((s) => s.textContent)).toEqual([
      '1Add to your app',
      '2Enter a code',
      '3Save recovery codes',
    ])
    expect(steps[0]).toHaveAttribute('aria-current', 'step')
    expect(screen.getByRole('img', { name: 'QR code for the authenticator app' })).toHaveAttribute(
      'src',
      setup.qrCodeUrl,
    )
    expect(region).toHaveTextContent('MedKit (l.magsaysay)')
    expect(region).toHaveTextContent('JBSW Y3DP EHPK 3PXP')
  })

  it('copies the key, then verifies a code and moves on', async () => {
    const user = userEvent.setup({ delay: null })
    // userEvent installs a clipboard stub on navigator; watch it.
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')
    const onVerify = vi.fn(() => Promise.resolve())
    render(<TwoFactorSetupForm setup={{ ...setup, qrCodeUrl: undefined }} onVerify={onVerify} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Copy key' }))
    expect(writeText).toHaveBeenCalledWith('JBSW Y3DP EHPK 3PXP')
    expect(await screen.findByRole('status')).toHaveTextContent('Copied.')
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'step')
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onVerify).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter all 6 digits.')
    await user.type(screen.getByLabelText('Code from the app'), '123456')
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onVerify).toHaveBeenCalledWith('123456')
    expect(await screen.findByRole('list', { name: 'Recovery codes' })).toBeInTheDocument()
  }, 15000)

  it('says a wrong code is wrong and clears it', async () => {
    const user = userEvent.setup({ delay: null })
    const onVerify = vi.fn(() => Promise.reject(new Error('wrong')))
    render(<TwoFactorSetupForm setup={setup} onVerify={onVerify} codeLength={4} />)
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    await user.type(screen.getByLabelText('Code from the app'), '0000')
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('That code is not right.')
    expect(screen.getByLabelText('Code from the app')).toHaveValue('')
    expect(screen.getByLabelText('Code from the app')).toHaveAttribute('aria-invalid', 'true')
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getAllByRole('listitem')[0]).toHaveAttribute('aria-current', 'step')
  }, 15000)

  it('shows the recovery codes once with copy all and download, then finishes', async () => {
    const user = userEvent.setup({ delay: null })
    const onCopy = vi.fn()
    const onDone = vi.fn()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('blocked'))
    render(
      <TwoFactorSetupForm
        setup={setup}
        onVerify={() => {}}
        onCopy={onCopy}
        onDone={onDone}
        codeLength={4}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    await user.type(screen.getByLabelText('Code from the app'), '1234')
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    const codes = await screen.findByRole('list', { name: 'Recovery codes' })
    expect(
      within(codes)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(setup.recoveryCodes)
    const steps = within(screen.getByRole('list', { name: 'Steps' })).getAllByRole('listitem')
    expect(steps[0]).toHaveTextContent('(done)')
    expect(steps[2]).toHaveAttribute('aria-current', 'step')
    await user.click(screen.getByRole('button', { name: 'Copy all' }))
    expect(onCopy).toHaveBeenCalledWith(setup.recoveryCodes.join('\n'))
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Copied.'))
    const download = screen.getByRole('link', { name: 'Download' })
    expect(download).toHaveAttribute('download', 'recovery-codes.txt')
    expect(decodeURIComponent(download.getAttribute('href') ?? '')).toContain(
      'a1b2-c3d4\ne5f6-g7h8',
    )
    await user.click(screen.getByRole('button', { name: 'Done' }))
    expect(onDone).toHaveBeenCalledOnce()
    expect(screen.getByRole('status')).toHaveTextContent('Two-step sign-in is on.')
    expect(screen.queryByRole('list', { name: 'Recovery codes' })).not.toBeInTheDocument()
  }, 15000)

  it('takes the looks and density', () => {
    render(<TwoFactorSetupForm setup={setup} onVerify={() => {}} variant="plain" dense />)
    const region = screen.getByRole('region')
    expect(region).toHaveAttribute('data-variant', 'plain')
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(twoFactorSetupVariants({ variant: 'outline' })).toContain('border')
  })
})
