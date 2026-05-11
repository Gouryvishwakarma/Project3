import {Page,Locator} from "@playwright/test";

export class regPage{

    readonly page:Page;
    readonly regBtnLink:Locator;
    readonly userName:Locator;
    readonly userEmail:Locator;
    readonly signupbtn:Locator;
    readonly gender:Locator;
    readonly name:Locator;
    readonly email:Locator;
    readonly password:Locator;
    readonly days:Locator;
    readonly months:Locator;
    readonly year:Locator;




    constructor(page:Page){

        this.page=page;
        this.regBtnLink=page.locator("//a[text()=' Signup / Login']");
        this.userName=page.locator("//input[@placeholder='Name']");
        this.userEmail=page.locator("//input[@data-qa='signup-email']");
        this.signupbtn=page.locator("//button[@data-qa='signup-button']");
        this.gender=page.locator("#uniform-id_gender2");
        this.name=page.getByLabel('Name');
        this.email=page.getByLabel('email');
        this.password=page.getByLabel('password');
        this.days=page.locator('#days');
        this.months=page.locator("//select[@data-qa='months']");
        this.year=page.locator("[name='years']");

    }
}