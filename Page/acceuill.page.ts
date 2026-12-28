    import { Page } from "@playwright/test"
    export class loginPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    
    elements={
        click_button_connexion:()=>this.page.locator("#lien-connexion"),
        btn_deco:()=>this.page.locator("#bouton-deconnexion")
        
    }
    
    async click_connexio (){
        await this.elements.click_button_connexion().click()
        
    }

      msg_deco(){
        return  this.elements.btn_deco()
    }
}