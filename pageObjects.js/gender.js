const { clear } = require('console');
const { basePage } = require('./basePage');


class gender extends basePage{
    constructor(page){
        super(page);
        this.male="//div[contains(text(),'Male')]";
        this.female="//div[contains(text(),'Female')]";
    }
    async maleOption(){
        await this.page.click(this.male);
        
    }
    async femaleOption(){
        await this.page.click(this.female);
    }
}
module.exports={gender};