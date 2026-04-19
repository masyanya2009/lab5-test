const puppeteer = require('puppeteer')

jest.setTimeout(20000)

describe('UI Tests SauceDemo', () => {
  let browser
  let page

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 50
    })
    page = await browser.newPage()
  })

  afterAll(async () => {
    await browser.close()
  })

  test('Login success', async () => {
    await page.goto('https://www.saucedemo.com/')
    await page.type('#user-name', 'standard_user')
    await page.type('#password', 'secret_sauce')
    await page.click('#login-button')
    await page.waitForSelector('.inventory_list')
  })

  test('Add to cart', async () => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]')
    await page.waitForSelector('.shopping_cart_badge')
  })

  test('Remove from cart', async () => {
    await page.click('[data-test="remove-sauce-labs-backpack"]')
  })

  test('Logout', async () => {
    await page.click('#react-burger-menu-btn')
    await page.waitForSelector('#logout_sidebar_link')
    await page.click('#logout_sidebar_link')
  })

  test('Invalid login', async () => {
    await page.goto('https://www.saucedemo.com/')
    await page.type('#user-name', 'standard_user')
    await page.type('#password', 'wrongpass')
    await page.click('#login-button')
    await page.waitForSelector('[data-test="error"]')
  })
})