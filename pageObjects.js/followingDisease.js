const{basePage}=require('./basePage');
class followingDisease extends basePage{
    constructor(page){
        super(page);
        this.diabetes="//div[contains(text(),'Diabetes (any stage)')]";
        this.heartDisease="//div[contains(text(),'Heart disease or stroke')]";
        this.highBloodPressure="//div[contains(text(),'High blood pressure')]";
        this.highCholesterol="//div[contains(text(),'High cholesterol')]";
        this.liverIssue="//div[contains(text(),'Liver disease or issues')]";
        this.pancreasIssue="//div[contains(text(),'Pancreas disease or issues')]";
        this.noneOption="//div[contains(text(),'None of the above')]";
        this.nextButton="//*[@id='app']/main/section[9]/div[2]/div/button";
    }
    async diabetesOption(){
        await this.click(this.diabetes);
        await this.click(this.nextButton);
    }
    async heartDiseaseOption(){
        await this.click(this.heartDisease);
        await this.click(this.nextButton);
    }
    async highBloodPressureOption(){
        await this.click(this.highBloodPressure);
        await this.click(this.nextButton);
    }
    async highCholesterolOption(){
        await this.click(this.highCholesterol);
        await this.click(this.nextButton);
    }
    async liverIssue(){
        await this.click(this.liverIssue);
        await this.click(this.nextButton);
    }
    async pancreaseIssue(){
        await this.click(this.pancreasIssue);
        await this.click(this.nextButton);
    }
    async noneOption(){
        await this.click(this.noneOption);
        await this.click(this.nextButton);
    }
}  
module.exports={followingDisease}; 