import { test, expect } from '@playwright/test'

test('Deve cadastrar uma nova tarefa', async ({ page }) => {
    await page.goto('http://localhost:8080')

    const inputTaskName = page.getByPlaceholder('Add a new Task')
    await inputTaskName.fill('Ler um livro de TypeScript')
    await inputTaskName.press('Enter')
})
