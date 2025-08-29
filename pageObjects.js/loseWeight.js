const{basePage}=require('./basePage');
class loseWeight extends basePage{
    constructor(page){
        super(page);
        this.tryTheKetoDiet="//div[contains(text(),'I just want to try the Keto diet')]";
        this.loseWeight="//div[contains(text(),'I want to try it and lose some weight')]";
        this.loseMoreWeight="//div[contains(text(),'I want to lose the maximum amount of weight')]";
    }
    async tryKetoDietOption(){
        await this.click(this.tryTheKetoDiet);
    }
    async loseWeightOption(){
        await this.click(this.loseWeight);
    }
    async loseMoreWeightOption(){
        await this.click(this.loseMoreWeight);
    }
}
module.exports={loseWeight};