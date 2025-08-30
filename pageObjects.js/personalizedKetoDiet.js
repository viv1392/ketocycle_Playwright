const{basePage}=require("../pageObjects.js/basePage");
class personalizedKetoDiet extends basePage{
    constructor(page){
        super(page);
        this.getPlanButton="//a[normalize-space()='Get your plan']";
    }
    async getPlan(){
        await this.click(this.getPlanButton);
    }   
}

module.exports={personalizedKetoDiet};