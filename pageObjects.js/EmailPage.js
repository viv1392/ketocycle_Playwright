const{basePage}=require('./basePage');
class EmailPage extends basePage{
    constructor(page){
        super(page);
        this.emailInput="#email-value";
        this.submitButton="#submitButton";
    }
    async enterEmail(email){
        await this.fill(this.emailInput,email);
        await this.click(this.submitButton);
    }
}    
module.exports={EmailPage};
