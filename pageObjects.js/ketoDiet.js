const { basePage } = require("./basePage");

class ketoDiet extends basePage{
    constructor(page){
        super(page)
        this.expert="//div[contains(text(),'Expert')]";
        this.heared="//*[@id='app']/main/section[2]/div[2]/div/div/label[2]/div/div[1]"
        this.beginner="//div[contains(text(),'Beginner')]";
    } 
    async expertOption(){
        await this.click(this.expert);
    }
    async hearedOption(){
        await this.click(this.heared);
    }
    async beginnerOption(){
        await this.click(this.beginner);
    }
}
module.exports={ketoDiet};