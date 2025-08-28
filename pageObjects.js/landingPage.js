const{basePage}=require('./basePage');



class landingPage extends basePage{
    constructor(page){
         super(page);
         this.takeQuiz="//*[@id='app']/main/section[1]/div/div/div[1]/a";
    }
    async landingUrl(){
        await this.navigation('https://gl.ketocycle.diet/');
    }
    async takequiz(){
        await this.click(this.takeQuiz);
        //waitTime(2000);
        
    }

}
module.exports={landingPage};