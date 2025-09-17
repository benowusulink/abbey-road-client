import {NewsView} from '../view/view.js';
import {NewsModel} from '../model/model.js';


export class NewsController {

	constructor(){
		console.log("news controller working")

		this.model = new NewsModel();
		this.view = new NewsView();

		this.render_news_articles_and_news_categories();
		
	}

	render_news_articles_and_news_categories = () => {

		this.model.registerListener((state)=>{
			this.view.creating_and_render_news_articles(state);
			this.view.creating_and_render_news_categories(state);
		});
		
		this.model.fetch_news()
		.then((res)=>{
			if(res.success){
				this.view.news_main_section1_nav1_ul1_li_hover(
					this.filter_news_categories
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

	filter_news_categories = (category_name) => {
		this.model.filter_news_categories(category_name)
	}
}