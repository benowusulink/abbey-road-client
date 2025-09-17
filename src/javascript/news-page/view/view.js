export class NewsView {

	constructor(){
	}

	creating_and_render_news_articles = (state) => {

		// if events are loading show loading bar
		if(state.news_loading){

			const news_main_section1_section1_div1 = 
			document.getElementById("news-main-section1-section1-div1")

			news_main_section1_section1_div1.style.display = 
			'flex';
		}
		// if events have finished loading 
		else{
			// remove loading 
			const news_main_section1_section1_div1 = 
			document.getElementById("news-main-section1-section1-div1")

			news_main_section1_section1_div1.style.display = 
			'none';

			// events finished loading and events exist within db
			if(!state.news_loading && state.news.length > 1){


				const section = 
				document.getElementById("news-main-section1-section1");

				section.replaceChildren(document.getElementById("news-main-section1-section1-div1"));

				//loop through each event and crrate an article
				state.news.forEach((articles)=>{

				
					// creating news-main-section1-section1 elements
					const article = document.createElement("article");
					const div1 = document.createElement("div");
					const div2 =document.createElement("div");
					const div3 = document.createElement("div");
					const div4 = document.createElement("div");
					const span1 = document.createElement("span");
					const span2 = document.createElement("span");
					const h3 = document.createElement("h3");
					const h4 = document.createElement("h4");
					const h5 = document.createElement("h5");
					const img = document.createElement("img");
					const p = document.createElement("p");

					// appending elements into the correct elements within the dom
					const section = 
					document.getElementById("news-main-section1-section1");

					section.appendChild(article);

					article.append(div1,div2);

					div1.append(span1,span2);
					span1.appendChild(h4);
					span2.appendChild(h3);

					div2.append(div3,div4);
					div3.append(img,h5);
					div4.appendChild(p);

					// adding relevant attributes to elements
					article.classList.add("news-main-section1-section1-article");

					div1.classList.add("news-main-section1-section1-article-div1");
					span1.classList.add("news-main-section1-section1-article-div1-span");
					span1.id = "news-main-section1-section1-article-div1-span1";
					h4.classList.add("news-main-section1-section1-article-div1-span1-h4");
					span2.classList.add("news-main-section1-section1-article-div1-span");
					span2.id = "news-main-section1-section1-article-div1-span2";
					h3.classList.add("news-main-section1-section1-article-div1-span1-h3");

					div2.classList.add("news-main-section1-section1-article-div2");
					div3.classList.add("news-main-section1-section1-article-div2-div1");
					img.classList.add("news-main-section1-section1-article-div2-div1-img");
					h5.classList.add("news-main-section1-section1-article-div2-div1-h5");
					div4.classList.add("news-main-section1-section1-article-div2-div2");
					p.classList.add("news-main-section1-section1-article-div2-div2-p");

					// adding text content to relevent elements 
					h4.textContent = `Date Published: ${articles.news_date}`
					h3.textContent = articles.news_headline
					h5.textContent = `Category: ${articles.news_category}`
					h4.textContent = `Date Published: ${articles.news_date}`
					p.textContent = articles.news_article

					img.setAttribute("src", articles.news_image)
					img.setAttribute("alt", `${articles.news_headline},  No image available`.padStart(1))
				})
			}

			// events finished loading and NO events exist within db
			if(!state.news_loading && state.news.length === 0){

				const section = 
				document.getElementById("news-main-section1-section1");

				section.replaceChildren(document.getElementById("news-main-section1-section1-div1"));

				const div1 = document.createElement("div");
				const h3 = document.createElement("h3");

				section.appendChild(div1)
				div1.append(h3)

				div1.setAttribute("id","news-main-section1-section1-div1");
				h3.setAttribute("id","news-main-section1-section1-div1-h3");

				h3.textContent = "Currently No News to Display";
			}
		}
	}

	creating_and_render_news_categories = (state) => {

		// cache main html ul element
		const mainUl = 
		document.getElementById("news-main-section1-nav1-ul-li-ul2");

		// if event_categories_loading is true 
		if(state.news_categories_loading){

			// hide any category divs if they exist
			const lis = 
			Array.from(
				document.getElementsByClassName("news-main-section1-nav1-ul-li-ul-li2")
			)

			// if category divs exist
			if(lis){

				// loop through each catergory and change display to none
				lis.forEach((li)=>{
					li.style.display = 'none';
				})
			}

			// cache loading li 
			const loading_li = 
			document.getElementById("news-main-section1-nav1-ul-li-ul-li1");

			// display loading li
			loading_li.style.display = 'block'

		}
		// if event_categories_loading is false
		else{

			// remove loading li 
			// cache loading li 
			const loading_li = 
			document.getElementById("news-main-section1-nav1-ul-li-ul-li1");

			// if loading_li exists remove loading li
			if(loading_li){

				loading_li.style.display = 'none';
			}

			mainUl.replaceChildren(document.getElementById("news-main-section1-nav1-ul-li-ul-li1"))
	

			// loop through each event_category and create li for main html 
			// ul element 
			state.news_categories.forEach((news_category)=>{

				// create elements
				const li = document.createElement("li");
				const p = document.createElement("p");

				// set element attributes
				li.setAttribute("class","news-main-section1-nav1-ul-li-ul-li2");
				li.setAttribute("name",news_category);
				p.setAttribute("class","news-main-section1-nav1-ul-li-ul-li-p");

				// set p textcontent
				p.textContent = news_category

				// appending created elements to dom 
				mainUl.append(li)
				li.append(p)
			})

		}

	}


	// adding event listeners to event categories
	news_main_section1_nav1_ul1_li_hover = (news_filter_function) => {

		// caching events_main_section1_nav1_ul1_li elements
		const mainli = 
		Array.from(
			document.getElementsByClassName("news-main-section1-nav1-ul-li")
		);

		// loop through mainLis
		mainli.forEach((li)=>{

			// add event listsner to events_main_section1_nav1_ul1_li2
			if(li.id === "news-main-section1-nav1-ul-li1"){

				const mainUl = 
				document.getElementById("news-main-section1-nav1-ul-li-ul1");

				li.addEventListener("mouseenter",(event)=>{

					console.log("mainli1 mouse enter");

					mainUl.style.display = 'block'; 

					add_click_news(mainUl)
				})

				li.addEventListener("mouseleave", (event)=>{

					console.log("mainli1 mouse leave")

					mainUl.style.display = 'none';

				})

			}
			else if (li.id === "news-main-section1-nav1-ul-li2") {

				const mainUl = 
				document.getElementById("news-main-section1-nav1-ul-li-ul2");

				li.addEventListener("mouseenter",(event)=>{

					console.log("mainli1 mouse enter");

					mainUl.style.display = 'block'; 

					add_click_news(mainUl)
				})

				li.addEventListener("mouseleave", (event)=>{

					console.log("mainli2 mouse leave")

					mainUl.style.display = 'none';

				})

			}
		})

		const add_click_news = (mainUl) => {

	  		if (mainUl.id === "news-main-section1-nav1-ul-li-ul1") {

	    		const subLis = 
	    		Array.from(document.getElementsByClassName("news-main-section1-nav1-ul-li-ul-li1"));

			    subLis.forEach((subli) => {

			      if (!subli.dataset.listenerAdded) {   // prevent duplicates

			        subli.addEventListener("click", (event) => {

			          console.log(subli.getAttribute("name"));

			          news_filter_function(subli.getAttribute("name"))

			          mainUl.style.display = "none";
			        });

			        subli.dataset.listenerAdded = "true"; // mark as added
			      }

			    });
			}

	  		else if (mainUl.id === "news-main-section1-nav1-ul-li-ul2") {

	   			const subLis = 
	   			Array.from(document.getElementsByClassName("news-main-section1-nav1-ul-li-ul-li2"));

	    		subLis.forEach((subli) => {

	      			if (!subli.dataset.listenerAdded) {  // prevent duplicates

				        subli.addEventListener("click", (event) => {

				          console.log(subli.getAttribute("name"));

				          news_filter_function(subli.getAttribute("name"))

				          mainUl.style.display = "none";
				        });

				        subli.dataset.listenerAdded = "true"; // mark as added
	      			}
	    		});
	  		}
		};

	}
};

