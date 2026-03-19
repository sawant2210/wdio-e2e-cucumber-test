import { Given, When, Then } from "@wdio/cucumber-framework";

/**
 * Selectors 
 * Title : CURA Healthcare Service 
 */
Given(/^User launches Cura Web app$/, async function()
{
    await browser.url("https://katalon-demo-cura.herokuapp.com/");
    await expect(browser).toHaveTitle("CURA Healthcare Service");
});
When(/^User clicks on make appointment button$/, async function()
{
    await $("=Make Appointment").click();
});
Then(/^Login Page should be displayed$/, async function()
{
   await expect(browser).toHaveUrl(/.*#login/);
});  //regex