export class Home {
    constructor(page){
        this.page = page; 
        this.SignInButton = page.getByRole('button', {name : "Sign in"});
        this.searchBox = page.getByRole('combobox', {name :/Search songs/});
        
    }

    async gotoyt(path){
        await this.page.goto(path)
    }

    async SignIn(){
        await this.SignInButton.click();
    }

    async SearchSong(song){
        await this.searchBox.fill(song);
        await this.searchBox.press('Enter');
    }

    
}