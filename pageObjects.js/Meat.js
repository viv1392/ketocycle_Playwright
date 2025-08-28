const{basePage}=require('./basePage')

class Meat extends basePage{
    constructor(page){
    super(page);
    this.allMeat="//div[contains(text(),'I eat all meats')]";
    this.poultry="//div[contains(text(),'Poultry')]";
    this.fish="//div[contains(text(),'Fish')]";
    this.lamb="//div[contains(text(),'Lamb')]";
    this.Vegetarian="//div[contains(text(),'I am vegetarian')]";
    this.nextButton="//*[@id='app']/main/section[5]/div[2]/div/button";
    }
    async vegetarianOption(){
        await this.click(this.Vegetarian);
        await this.click(this.nextButton);

    }
    async multipleOption(){
        await this.click(this.poultry);
        await this.click(this.fish);
        await this.click(this.lamb);
        await this.click(this.nextButton);
    }
    async meatOption(){
        await this.click(this.allMeat);
        await this.click(this.nextButton);
    }
 }
 module.exports={Meat};
