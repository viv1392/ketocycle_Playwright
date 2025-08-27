const{basePage}=require('./basePage');
class informationPage extends basePage{
    constructor(page){
        super(page);
        this.gotIt="//button[normalize-space()='Got it']";
    }
    async gotItobutton(){
        await this.click(this.gotIt);
    }
}
module.exports={informationPage};