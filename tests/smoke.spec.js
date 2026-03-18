import { expect, test } from '@playwright/test'

const routes = [
  { hash: '#/', heading: 'Trusted road journeys from Balaghat to' },
  { hash: '#/about', heading: 'About Us' },
  { hash: '#/packages', heading: 'Tour packages for temple circuits, family trips,' },
  { hash: '#/gallery', heading: 'Travel moments, destination photos,' },
  { hash: '#/contact', heading: 'Contact the team for tour planning,' },
]

test.describe('route smoke', () => {
  for (const route of routes) {
    test(`renders ${route.hash}`, async ({ page }) => {
      await page.goto(`/${route.hash}`)
      await expect(page.getByRole('banner')).toBeVisible()
      await expect(page.getByText(route.heading, { exact: false })).toBeVisible()
      await expect(page.getByRole('contentinfo')).toBeVisible()
    })
  }
})

test('home navigation and legal pages work', async ({ page }) => {
  await page.goto('/#/')
  const mainNav = page.getByLabel('Main navigation')

  await mainNav.getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/#\/about$/)
  await expect(page.getByText('Our Story', { exact: false })).toBeVisible()

  await mainNav.getByRole('link', { name: 'Packages' }).click()
  await expect(page).toHaveURL(/#\/packages$/)
  await expect(page.getByText('Catalogue', { exact: false })).toBeVisible()

  await mainNav.getByRole('link', { name: 'Gallery' }).click()
  await expect(page).toHaveURL(/#\/gallery$/)
  await expect(page.getByText('Visual Reel', { exact: false })).toBeVisible()

  await mainNav.getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL(/#\/contact$/)
  await expect(page.getByRole('button', { name: 'Send Enquiry' })).toBeVisible()

  await page.getByRole('link', { name: 'Privacy Policy' }).click()
  await expect(page).toHaveURL(/#\/privacy$/)
  await expect(page.getByRole('heading', { name: /Privacy practices for enquiries/i })).toBeVisible()

  await page.goto('/#/')
  await page.getByRole('link', { name: 'Terms of Service' }).click()
  await expect(page).toHaveURL(/#\/terms$/)
  await expect(page.getByRole('heading', { name: /Basic booking, enquiry, and communication terms/i })).toBeVisible()
})

test('contact form validates and accepts input', async ({ page }) => {
  await page.goto('/#/contact')

  await page.getByLabel('Full Name').fill('Test Customer')
  await page.getByLabel('Phone Number').fill('7999559232')
  await page.getByLabel('Destination').fill('Ayodhya')
  await page.getByLabel('Travel Type').selectOption('Pilgrimage')
  await page.getByLabel('Travel Dates').fill('Next month')
  await page.getByLabel('Trip Details').fill('Family travel enquiry')

  await expect(page.getByLabel('Full Name')).toHaveValue('Test Customer')
  await expect(page.getByLabel('Phone Number')).toHaveValue('7999559232')

  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('button', { name: 'Send Enquiry' }).click()
  const popup = await popupPromise
  await expect(popup).toHaveURL(/(wa\.me|api\.whatsapp\.com)/)
  await popup.close()
})

test('newsletter form is usable from footer', async ({ page }) => {
  await page.goto('/#/')
  const emailInput = page.getByLabel('Email address')
  await emailInput.fill('traveler@example.com')
  await expect(emailInput).toHaveValue('traveler@example.com')
  const popupPromise = page.waitForEvent('popup')
  await page.getByRole('button', { name: 'Subscribe' }).click()
  const popup = await popupPromise
  await expect(popup).toHaveURL(/(wa\.me|api\.whatsapp\.com)/)
  await popup.close()
})
