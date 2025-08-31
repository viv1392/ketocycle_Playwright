const{test,expect}=require('@playwright/test')
import { landingPage } from '../pageObjects.js/landingPage'
import { gender } from '../pageObjects.js/gender';
import { ketoDiet } from '../pageObjects.js/ketoDiet';
import { informationPage } from '../pageObjects.js/informationPage';
import { mealPreparation } from '../pageObjects.js/mealPreparation';
import { Meat } from '../pageObjects.js/Meat';
import { ingredients } from '../pageObjects.js/ingredients';
import { physicallyActive } from '../pageObjects.js/physicallyActive';
import { loseWeight } from '../pageObjects.js/loseWeight';
import { followingDisease } from '../pageObjects.js/followingDisease';
import { Measurements } from '../pageObjects.js/Measurements';
import { userData } from '../UserData/userData';
import { personalizedKetoDiet } from '../pageObjects.js/personalizedKetoDiet';
const { EmailPage } = require('../pageObjects.js/EmailPage');
const { recievePlan } = require('../pageObjects.js/recievePlan');

test.describe("Keto Test",()=>{

    test('Test One',async({page})=>{
       const lndPage= new landingPage(page);
       const genderPage=new gender(page);
       const diet=new ketoDiet(page);
       const inform=new informationPage(page);
       const mealTime=new mealPreparation(page)
       const meat =new Meat(page);
       const ingre=new ingredients(page);
       const active=new physicallyActive(page);
       const weightGoal=new loseWeight(page);
       const disease=new followingDisease(page);
       const measurement=new Measurements(page);
       const personalizedKetoDietPage=new personalizedKetoDiet(page);
       const emailPage=new EmailPage(page);
       const recievePlanPage=new recievePlan(page);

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

       // Meat section
       await meat.vegetarianOption();

       //ingredients Options
       await ingre.multipleOptionsIngredients();

       //physically Active
       await active.lightModeOption();

       //weight Goal
       await weightGoal.loseWeightOption();

       //following Disease
       await disease.diabetesOption();  

       //Measurements Metric Data
      await measurement.MetricDataOption(userData.age,userData.height,userData.currWeight,userData.targetWeight);

        //Measurements Imperial Data 
        //await measurement.ImperialDataOption(userData.DataImperail.Age,userData.DataImperail.ft,userData.DataImperail.inch,userData.DataImperail.currWeight,userData.DataImperail.targetWeight);

        //Personalized Keto Diet Page
        await personalizedKetoDietPage.getPlan();

        // email page
        
        await emailPage.enterEmail(userData.email); 

        // recieve Plan page
        await recievePlanPage.getPlan("Receive my plan");

    
    })

})