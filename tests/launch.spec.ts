import{test} from '@playwright/test';

test('I am going to launch the page',async({page})=>
{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
    await page.waitForTimeout(5000);
})

test('I am going to launch the amazon page',async({page})=>
{
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(5000);
})

test('I am gonna launch tutorialspoint page',async({page})=>
{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
    await page.waitForTimeout(5000);
})

// ID:
test('locators',async({page})=>
{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
    await page.locator('#name').fill('Swetha'); // ID(#)
    await page.locator('name="gender"').click(); // Attribute 
    await page.locator('[type="radio"]').nth(1).click(); // Attribute 
})
test('locators using class',async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('[placeholder*=Enter Name]').fill('Swetha'); // contains (*)
    await page.locator('[id^="em"]').fill('swetha@example.com'); //  starts with (^)
    await page.locator('[id$="one"]').fill('9876543210'); // ends with ($)
    await page.locator('.form-check-input').nth(0).click(); // class (.)
    await page.locator('.form-check-input').first().click(); // class(.) //male
    await page.locator('.form-check-input').last().click(); // class(.) //saturday
    await page.locator("span input").first().fill("selenium"); // parent and child
    await page.locator("span input").last().fill("playwright"); // parent and child
    // await page.locator("a:has-text('Online Trainings')").click(); // // text=('tagname :has-text("text")') it filter 
    await page.locator('text=/Udemy/').click(); // text with contain/testname
    await page.locator('input+label:has-text("Female")').click(); // siblings (+)
    await page.locator('input[id="female"]+label').click(); // siblings (+)
    await page.fill('#phone',"45666")// fill method
    await page.fill('[id="phone"]',"122222") // fill with attribute
    await page.click("#sunday") // click()
    await page.click('[id="sunday"]') // attribute with click
    await page.waitForTimeout(2000); 
})

test('locators 3',async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    let a  = page.locator('[placeholder="Type to Select Countries"]'); // locator with a variable (await should be used where the action/method is performed)
    await a.fill('India');
    let b = page.locator('[name="radioButton"]')
    await b.nth(1).click();
    await page.locator('#checkBoxOption1').check() //check method
    await page.pause()
    await page.locator('#checkBoxOption1').check()
    await page.locator('#checkBoxOption1').click() // click method
    await page.pause()
    await page.locator('#checkBoxOption1').click()
    await page.getByPlaceholder('Enter Your Name').fill('Swetha') // getByPlaceholder
    // await page.getByText('Open tab').click() // getByText
    await page.getByRole('radio').nth(1).click() // getByRole
})

test('locators 4',async({page})=>
{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');
    await page.getByLabel('Email:').fill('swetha@example.com') // Get an element using getByLabel
    await page.locator("//input[@name='mobile']").fill('9876543210') // xpath // tagname[@attribute='value']
    await page.locator("(//input[@type='radio'])[2]").click();// xpath // (tagname[@attribute='value'])[index]
    await page.locator("textarea").fill('This is a test message') // xpath // tagname
})