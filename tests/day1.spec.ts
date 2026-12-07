import{test} from '@playwright/test';

test('I am going to launch the page',async({page})=>
{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
    await page.waitForTimeout(5000);
})
