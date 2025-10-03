class basePage{
    constructor(page){
        this.page=page;
    }
    async navigation(url){
       await this.page.goto(url)
       //await this.page.waitLoadState('networkidle');
    }
    async click(selector){
        const isXPath = (s) => typeof s === 'string' && (s.trim().startsWith('//') || s.trim().startsWith('(//') || s.trim().startsWith('.//') || s.trim().startsWith('xpath='));
        const locator = isXPath(selector) ? this.page.locator(`xpath=${selector}`) : this.page.locator(selector);
        await locator.waitFor({ state: 'visible', timeout: 5000 }).catch(()=>{});
        try{
            await locator.click({ timeout: 5000 });
        }catch(err){
            // fallback: try to click via JS
            if (isXPath(selector)){
                await this.page.evaluate((s)=>{
                    const res = document.evaluate(s, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
                    const el = res && res.singleNodeValue;
                    if (el) el.click();
                }, selector);
            } else {
                await this.page.evaluate((s)=>{const el = document.querySelector(s); if (el) el.click();}, selector);
            }
        }
    }
    async fill(selector,text){
       const isXPath = (s) => typeof s === 'string' && (s.trim().startsWith('//') || s.trim().startsWith('(//') || s.trim().startsWith('.//') || s.trim().startsWith('xpath='));
       const locator = isXPath(selector) ? this.page.locator(`xpath=${selector}`) : this.page.locator(selector);
       // wait until visible and enabled
       await locator.waitFor({ state: 'visible', timeout: 5000 }).catch(()=>{});
       try{
           await locator.fill(String(text), { timeout: 5000 });
           return;
       }catch(err){
           // fallback: set value via JS in case element is hidden or controlled by framework
            if (isXPath(selector)){
                await this.page.evaluate((s, v) => {
                    const res = document.evaluate(s, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
                    const el = res && res.singleNodeValue;
                    if (!el) return;
                    el.focus && el.focus();
                    el.value = v;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }, selector, String(text));
            } else {
                await this.page.evaluate((s, v) => {
                    const el = document.querySelector(s);
                    if (!el) return;
                    el.focus && el.focus();
                    el.value = v;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                }, selector, String(text));
            }
       }
    }
    async isVisible(selector,text){
       return await this.page.isVisible(selector,text)
    }
    async waitTime(x){
        await this.page.waitForTimeout(x);
    }
}
module.exports={basePage};