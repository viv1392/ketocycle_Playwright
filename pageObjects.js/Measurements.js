const{basePage}=require('./basePage')
class Measurements extends basePage{
    constructor(page){
        super(page);
        this.age="#formAgeInput";
        this.cmInput="#formHeightCmInput";
        this.kgInput="#formCurrentWeightKgInput";
        this.targetWeigt="#formTargetWeightKgInput";
        this.nextButton="//*[@id='app']/main/section[10]/div[2]/div/form/button/div";
    }
    async MetricDataOption(Age,height,currWeight,targetWeight){
        await this.fill(this.age,Age);
        await this.fill(this.cmInput,height);
        await this.fill(this.kgInput,currWeight);
        await this.fill(this.targetWeigt,targetWeight);
        await this.click(this.nextButton);
    }
}
module.exports={Measurements};