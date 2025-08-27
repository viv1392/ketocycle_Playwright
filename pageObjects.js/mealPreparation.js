const{basePage}=require('./basePage')
class mealPreparation extends basePage{
    constructor(page){
       super(page);
       this.thirtyMinutes="//div[contains(text(),'Up to 30 minutes')]";
       this.oneHour="//div[contains(text(),'Up to 1 hour')]";
       this.moreThanOnehrs="//div[contains(text(),'More than 1 hour')]";
    }
    async thirtyMinutesOption(){
        await this.click(this.thirtyMinutes);
    }
    async oneHourOption(){
        await this.click(this.oneHour);
    }
    async morethanOneHrsOption(){
        await this.click(this.moreThanOnehrs);
    }
    
}
module.exports={mealPreparation};