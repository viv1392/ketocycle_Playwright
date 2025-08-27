const{test,expect}=require('@playwright/test')
import { landingPage } from '../pageObjects.js/landingPage'
import { gender } from '../pageObjects.js/gender';
import { ketoDiet } from '../pageObjects.js/ketoDiet';
import { informationPage } from '../pageObjects.js/informationPage';
import { mealPreparation } from '../pageObjects.js/mealPreparation';

test.describe("Keto Test",()=>{

    test('Test One',async({page})=>{
       const lndPage= new landingPage(page);
       const genderPage=new gender(page);
       const diet=new ketoDiet(page);
       const inform=new informationPage(page);
       const mealTime=new mealPreparation(page)

       // landing page

       await lndPage.landingUrl();
       await lndPage.takequiz();

       //gender selction
       
       await genderPage.maleOption();

       // ketoDiet level
       await diet.beginnerOption();
       
       //information
       await inform.gotItobutton();
       //meal preparation time
       await mealTime.oneHourOption();
    
    })

})