class basePage{
    constructor(page){
        this.page=page;
    }
    async navigation(url){
       await this.page.goto(url)
    }
    async click(selector){
        await this.page.click(selector);
    }
    async fill(selector,text){
       return await this.page.fill(selector,text);
    }
    async isVisible(text){
       return await this.page.isVisible(text)
    }
}
module.exports={basePage};