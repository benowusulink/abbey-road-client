import { EventsView } from '../view/view.js';
import { EventsModel } from '../model/model.js';

export class EventsController {

	constructor(){

		this.view = new EventsView();
		this.model = new EventsModel();

		this.render_event_articles_and_event_categories();
	}

	render_event_articles_and_event_categories = () => {

		this.model.registerListener((state)=>{
			this.view.creating_and_render_event_articles(state);
			this.view.creating_and_render_event_categories(state);
		});
		
		this.model.fetch_events()
		.then((res)=>{
			if(res.success){
				
				this.view.events_main_section1_nav1_ul1_li_hover(
					this.filter_event_categories
				)
			}
			else{
				console.log("error",res)
			}
		})
		.catch((err)=>{
			console.log(err)
		})
	}

	filter_event_categories = (category_name) => {
		this.model.filter_event_categories(category_name)
	}



}