import { test, expect } from '@playwright/test';

const employeeData = [
  { firstName: 'raju', lastName: 'hj' },
  { firstName: 'sohan', lastName: 'b' },
  { firstName: 'mottu', lastName: 'br' },
  { firstName: 'mottu pattu', lastName: 'pr' }
];  

for (const employee of employeeData) {

test(`add employee ${employee.firstName} ${employee.lastName}`, async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'PIM' }).click();

  await page.getByRole('link', { name: 'Add Employee' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill(employee.firstName);

  await page.getByRole('textbox', { name: 'Last Name' }).fill(employee.lastName);

  await page.getByRole('button', { name: 'Save' }).click();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/391');
});
}