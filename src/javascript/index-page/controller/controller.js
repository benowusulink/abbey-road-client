import {IndexModel} from '../model/model.js';
import {IndexView} from '../view/view.js';

export class IndexController {

	constructor(){

		this.model = new IndexModel();
		this.view =  new IndexView();

		this.view.init();

		this.get_latest_news_and_events();

		this.get_index_page_elements();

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

	get_index_page_elements = ()=>{

		this.model.registerListener((state)=>{
			this.view.render_editable_page_elements(state)
		});

		this.model.fetch_index_page_elements();
	}

	get_latest_news_and_events = () =>{

		this.model.registerListener((state)=>{
			this.view.add_news_and_events(state)
		});

		this.model.fetch_latest_news_and_events();
	}


}