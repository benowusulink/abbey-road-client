import {IndexModel} from '../model/model.js';
import {IndexView} from '../view/view.js';

export class IndexController {

	constructor(){

		this.model = new IndexModel();
		this.view =  new IndexView();

		this.view.init();

		this.get_latest_news_and_events();

		this.display_user_email();

		this.view.submit_user_email(
			this.submit_user_email
		);

		this.model.get_images()
		.then((res)=>{
			console.log(res)
			this.view.render_images(res.images) 
		})
		.catch((err)=>{
			console.log(err)
		})
		
	}

	display_user_email = ()=>{

		this.model.registerListener((state)=>{
			this.view.display_user_email(state)
		});
	}

	submit_user_email = (email) =>{
		this.model.submit_user_email(email);
	}

	get_latest_news_and_events = () =>{

		this.model.fetch_latest_news_and_events()

		this.model.registerListener((state)=>{
			this.view.add_news_and_events(state)
		});
	}
}