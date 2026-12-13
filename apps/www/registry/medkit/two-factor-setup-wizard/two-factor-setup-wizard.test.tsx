import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { TwoFactorSetupWizard, twoFactorSetupWizardVariants } from './two-factor-setup-wizard'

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

describe('TwoFactorSetupWizard', () => {
  it('shows only the first step under "Step 1 of 3" with the QR code, account and key', () => {
    render(<TwoFactorSetupWizard setup={setup} onVerify={() => {}} />)
    const region = screen.getByRole('region', { name: 'Turn on two-step sign-in' })
    expect(region).toHaveAttribute('data-slot', 'two-factor-setup-wizard')
    expect(region).toHaveAttribute('data-step', 'scan')
    expect(region).toHaveTextContent('Step 1 of 3')
    expect(screen.getByRole('progressbar', { name: 'Step 1 of 3' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Add to your app' })).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Steps' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Enter a code' })).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'QR code for the authenticator app' })).toHaveAttribute(
      'src',
      setup.qrCodeUrl,
    )
    expect(region).toHaveTextContent('MedKit (l.magsaysay)')
    expect(region).toHaveTextContent('JBSW Y3DP EHPK 3PXP')
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  it('copies the key, continues to step 2 and focuses its heading', async () => {
    const user = userEvent.setup({ delay: null })
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')
    render(<TwoFactorSetupWizard setup={{ ...setup, qrCodeUrl: undefined }} onVerify={() => {}} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Copy key' }))
    expect(writeText).toHaveBeenCalledWith('JBSW Y3DP EHPK 3PXP')
    expect(await screen.findByRole('status')).toHaveTextContent('Copied.')
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByRole('region')).toHaveTextContent('Step 2 of 3')
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 3, name: 'Enter a code' })).toHaveFocus(),
    )
    expect(screen.queryByText('JBSW Y3DP EHPK 3PXP')).not.toBeInTheDocument()
  }, 15000)

  it('refuses an incomplete code in words, then verifies and moves to step 3', async () => {
    const user = userEvent.setup({ delay: null })
    const onVerify = vi.fn(() => Promise.resolve())
    render(<TwoFactorSetupWizard setup={setup} onVerify={onVerify} />)
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onVerify).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter all 6 digits.')
    await user.type(screen.getByLabelText('Code from the app'), '123456')
    await user.click(screen.getByRole('button', { name: 'Verify' }))
    expect(onVerify).toHaveBeenCalledWith('123456')
    expect(await screen.findByRole('list', { name: 'Recovery codes' })).toBeInTheDocument()
    expect(screen.getByRole('region')).toHaveTextContent('Step 3 of 3')
    expect(screen.getByRole('progressbar', { name: 'Step 3 of 3' })).toBeInTheDocument()
  }, 15000)

  it('says a wrong code is wrong, clears it, and Back returns to step 1', async () => {
    const user = userEvent.setup({ delay: null })
    const onVerify = vi.fn(() => Promise.reject(new Error('wrong')))
    render(<TwoFactorSetupWizard setup={setup} onVerify={onVerify} codeLength={4} />)
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    await user.type(screen.getByLabelText('Code from the app'), '0000')
    await user.keyboard('{Enter}')
    expect(await screen.findByRole('alert')).toHaveTextContent('That code is not right.')
    expect(screen.getByLabelText('Code from the app')).toHaveValue('')
    expect(screen.getByLabelText('Code from the app')).toHaveAttribute('aria-invalid', 'true')
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByRole('region')).toHaveTextContent('Step 1 of 3')
    expect(screen.getByRole('heading', { level: 3, name: 'Add to your app' })).toBeInTheDocument()
  }, 15000)

  it('shows the recovery codes with copy all and download, then finishes', async () => {
    const user = userEvent.setup({ delay: null })
    const onCopy = vi.fn()
    const onDone = vi.fn()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('blocked'))
    render(
      <TwoFactorSetupWizard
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
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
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
    expect(screen.queryByText(/Step \d of 3/)).not.toBeInTheDocument()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  }, 15000)

  it.each(['default', 'plain', 'outline'] as const)(
    'shows the same content in the %s look',
    (variant) => {
      render(<TwoFactorSetupWizard setup={setup} onVerify={() => {}} variant={variant} />)
      const region = screen.getByRole('region', { name: 'Turn on two-step sign-in' })
      expect(region).toHaveAttribute('data-variant', variant)
      expect(region).toHaveTextContent('Step 1 of 3')
      expect(region).toHaveTextContent('JBSW Y3DP EHPK 3PXP')
      expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
    },
  )

  it('takes dense, a title, className and other props', () => {
    render(
      <TwoFactorSetupWizard
        setup={setup}
        onVerify={() => {}}
        dense
        title="Secure your account"
        className="extra"
        data-testid="wizard"
      />,
    )
    const region = screen.getByRole('region', { name: 'Secure your account' })
    expect(region).toBe(screen.getByTestId('wizard'))
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(region).toHaveClass('extra', 'gap-4')
    expect(screen.getByRole('img')).toHaveClass('size-32')
    expect(twoFactorSetupWizardVariants({ variant: 'outline' })).toContain('border')
  })
})
