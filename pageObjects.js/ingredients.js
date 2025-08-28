const { basename } = require('path');
const{basePage}=require('./basePage')
 
class ingredients extends basePage{
    constructor(page){
        super(page)
        this.allIngredients="//div[contains(text(),'I eat them all')]";
        this.mushroom="//div[contains(text(),'Mushrooms')]";
        this.cheese="//div[contains(text(),'Cheese')]";
        this.goatCheese="//div[contains(text(),'Goat cheese')]";
        this.nextButton="//*[@id='app']/main/section[6]/div[2]/div/button";
    }
    async allIngredientsOption(){
        await this.click(this.allIngredients);
        await this.click(this.nextButton);
    }
    async multipleOptionsIngredients(){
        await this.click(this.mushroom);
        await this.click(this.cheese);
        await this.click(this.goatCheese);
        await this.click(this.nextButton);
    }
}
module.exports={ingredients};