import { test, expect } from '@playwright/test';
import { loginPom } from '../Page/acceuill.page';
import { SigninPom } from '../Page/signin.page';



let lp:loginPom
 let Sn:SigninPom

 
    test.beforeEach("test log",async ({page})=>{
        await page.goto("https://adjuge.thrundrz.fr/")
        lp = new loginPom(page)
        Sn = new SigninPom(page)
    })

    test("login valide",{tag:"@tnr"} ,async ({page})=>{
        await lp.click_connexio()
        await Sn.conexion("membre1@adjuge.test","Password123!")
        // await expect(page).toHaveURL("https://adjuge.thrundrz.fr/")
        await expect(lp.msg_deco()).toBeVisible()

})

