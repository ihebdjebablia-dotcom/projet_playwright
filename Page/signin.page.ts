    import { Page } from "@playwright/test"
    export class SigninPom {
        readonly  page:Page

    constructor(p:Page){
        this.page=p
    }
    
    elements={
        champ_email:()=>this.page.locator("#champ-email"),
        champ_mdp:()=>this.page.locator("#champ-password"),
        btn_conexion:()=>this.page.locator("#bouton-connexion")
       


    }
    
    async remplir_email (a:string){
        await this.elements.champ_email().fill(a)
        
    }
    async remplir_mdp(b:string){
        await this.elements.champ_mdp().fill(b)
    }

    async click_conexion (){
        await this.elements.btn_conexion().click()
    }
     
    async conexion(mail:string, mdp:string,){
        await this.remplir_email(mail)
        await this.remplir_mdp(mdp)
        await this.click_conexion()
    }

}