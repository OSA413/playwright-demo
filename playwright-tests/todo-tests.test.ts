import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

test.beforeEach(async ({page}) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
})

test.describe("Тестирование TODO приложения", () => {
    
    test.describe("Простые кейсы", () => {
        test("Добавление новой задачи", async ({page}) => {
            // await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
            await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Сходить в магазин');
            await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
            await expect(page.getByTestId('todo-title')).toContainText('Сходить в магазин');
        });

        test("Отметка задачи как выполненной", async({page}) => {
            // await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
            await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('asdfghj');
            await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
            await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
            await expect(page.getByTestId('todo-item')).toHaveClass("completed");
        });
        test("Удаление задачи", async({page}) => {
            // await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
            await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Сходить в магазин');
            await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');            
            await expect(page.getByTestId('todo-title')).toContainText('Сходить в магазин');
            await page.getByTestId('todo-title').hover();
            await page.getByRole('button', { name: 'Delete' }).click();
            // await expect(page.getByTestId('todo-title')).toBeEmpty();
        });
        test("Редактирование задачи", () => {});
        test("Фильтрация задач", () => {});
        test("Очистка выполненных задач", () => {});
        test("Проверка пустого ввода", () => {});
    })

    test.describe("Сложные кейсы", () => {
        test("Сложный кейс №", async ({page}) => {
            const todoList = Array.from(new Set([
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
                faker.music.genre(),
            ]));

            for (let targetNumber = 0; targetNumber < todoList.length; targetNumber++) {
                await page.getByRole('textbox', { name: 'What needs to be done?' }).fill(todoList[targetNumber]);
                await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');

                await expect(page.getByTestId('todo-title')).toContainText(todoList.slice(0, targetNumber + 1));
                for (const todoName of todoList.slice(targetNumber + 1, todoList.length)) {
                    const count = await page.getByTestId('todo-title').count();
                    for (let i = 0; i < count; i++) {
                        const locator = page.getByTestId('todo-title').nth(i);
                        await expect(locator).not.toContainText(todoName);
                    }
                }
            }
        })
    })
})