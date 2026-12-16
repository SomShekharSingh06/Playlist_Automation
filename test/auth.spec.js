import {test , expect} from '@playwright/test';
import { Home } from '../pages/Home';


test("Manual login to Google to save session" , async({page})=>{
    test.setTimeout(5*60_000);

    const home = new Home(page);

    await home.gotoyt("https://music.youtube.com");    
    // await home.SignIn();


})