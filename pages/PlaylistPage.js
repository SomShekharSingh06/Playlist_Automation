    import { url } from "node:inspector";
    import { Home } from "./Home";

    export class PlaylistPage{
        constructor(page){
            this.page = page;
            this.playpausebtn = page.getByRole('button', { name: /Pause/i });
            this.nextSongBtn =  page.getByRole('button', { name: 'Next' });
            this.prevSongBtn =  page.getByRole('button', { name: 'Previous' });

        }

        async PlayPlaylists(url){
            await this.page.goto(url);

            //Handling APIs response for the list of songs in an array.{main file ExtractPlalist.js}

            this.page.on('response', async(response)=>{
                if(!response.url().includes('/youtubei/v1/browse')){
                    return //condition;
                }
            })
            
        }

        async PlayPause(){
            // await page.locator("yt-icon-button[id='play-pause-button'] button[id='button'] div");
            
        }


    }