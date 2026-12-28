    import { Page } from "@playwright/test"
    export class loginPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    
    elements={
        click_button_connexion:()=>this.page.locator("#lien-connexion")
        
       


    }
    
    async click_connexio (){
        await this.elements.click_button_connexion().click()
        
    }
}