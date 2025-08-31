const{basePage}=require('./basePage');
class recievePlan extends basePage{
    constructor(page){
        super(page);
        this.weeklyPlan="#getPlanButton";
    }
    async getPlan(text){
        await this.isVisible(this.weeklyPlan,text);
    }
}
module.exports={recievePlan};