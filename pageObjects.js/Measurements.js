const{basePage}=require('./basePage')
class Measurements extends basePage{
    constructor(page){
        super(page);
        this.age="#formAgeInput";
        this.cmInput="#formHeightCmInput";
        this.kgInput="#formCurrentWeightKgInput";
        this.targetWeigt="#formTargetWeightKgInput";
        this.nextButton="//*[@id='app']/main/section[10]/div[2]/div/form/button/div";

        //Imperial Selectors
        this.ImperialRadioButton="//button[normalize-space()='Imperial']";
        this.ageImperial="#formAgeInput";
        this.feetInput="#formHeightFeetInput";
        this.inchesInput="#formHeightInchesInput";
        this.poundsInput="#formCurrentWeightLbInput";
        this.targetWeightPounds="#formTargetWeightLbInput";
    }
    async MetricDataOption(Age,height,currWeight,targetWeight){
        await this.fill(this.age,Age);
        await this.fill(this.cmInput,height);
        await this.fill(this.kgInput,currWeight);
        await this.fill(this.targetWeigt,targetWeight);
        await this.click(this.nextButton);
    }
    async ImperialDataOption(Age,feet,inches,currWeight,targetWeight){
            await this.click(this.ImperialRadioButton);
            await this.fill(this.ageImperial,Age);
            await this.fill(this.feetInput,feet);
            await this.fill(this.inchesInput,inches);
            await this.fill(this.poundsInput,currWeight);
            await this.fill(this.targetWeightPounds,targetWeight);
            await this.click(this.nextButton);
        }
    }

module.exports={Measurements};