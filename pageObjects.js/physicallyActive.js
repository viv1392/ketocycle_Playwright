const{basePage}=require('./basePage')
class physicallyActive extends basePage{
    constructor(page){
        super(page);
        this.workOutHero="//*[@id='app']/main/section[7]/div[2]/div/div/label[1]/div/div[1]";
        this.lightMode="//div[contains(text(),'Light-mode (1-2 workouts /week)')]";
        this.newbie="//div[contains(text(),'A newbie (Just starting)')]";
    }
    async workOutHeroOption(){
        await this.click(this.workOutHero);
    }
    async lightModeOption(){
        await this.click(this.lightMode);
    }
    async newbieOption(){
        await this.click(this.newbie);
    }
}
module.exports={physicallyActive}