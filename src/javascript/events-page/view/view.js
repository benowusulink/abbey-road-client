export class EventsView {

	constructor(){
	
	}

	creating_and_render_event_articles = (state) => {

		// if events are loading show loading bar
		if(state.events_loading){

			const events_main_section1_section1_div2 = 
			document.getElementById("events-main-section1-section1-div2")

			events_main_section1_section1_div2.style.display = 
			'flex';
		}
		// if events have finished loading 
		else{
			// remove loading 
			const events_main_section1_section1_div2 = 
			document.getElementById("events-main-section1-section1-div2")

			events_main_section1_section1_div2.style.display = 
			'none';

			// events finished loading and events exist within db
			if(!state.events_loading && state.events.length > 1){


				const section = 
				document.getElementById("events-main-section1-section1");

				section.replaceChildren(document.getElementById("events-main-section1-section1-div2"));

				//loop through each event and crrate an article
				state.events.forEach((articles)=>{

					// creating events-main-section1-section1-article elements
					const article = document.createElement("article");
					const div1 = document.createElement("div");
					const div2 =document.createElement("div");
					const div3 = document.createElement("div");
					const div4 = document.createElement("div");
					const span1 = document.createElement("span");
					const span2 = document.createElement("span");
					const span3 = document.createElement("span");
					const span4 = document.createElement("span");
					const h3 = document.createElement("h3");
					const h4 = document.createElement("h4");
					const p = document.createElement("p");
					const p2 = document.createElement("p");
					const div5 = document.createElement("div");

					// appending elements into the correct elements within the dom
					section.appendChild(article);

					article.append(div1,div2);

					div1.append(span1,span2);

					div2.append(div3,div4);

					div3.append(h4,div5,p);
					div5.append(span3,h3);

					div4.append(span4,p2);

					// adding relevant attributes to elements
					article.classList.add("events-main-section1-section1-article");

					div1.classList.add("events-main-section1-section1-article-div1");
					span1.classList.add("events-main-section1-section1-article-span");
					span1.id = "events-main-section1-section1-article-span1";
					span2.classList.add("events-main-section1-section1-article-span");
					span2.id = "events-main-section1-section1-article-span2";

					div2.classList.add("events-main-section1-section1-article-div2");
					div3.classList.add("events-main-section1-section1-article-div2-div1");
					h4.classList.add("events-main-section1-section1-article-div2-div1-h4");
					div5.id = "events-main-section1-section1-article-div2-div1-div1";
					span3.classList.add("events-main-section1-section1-article-div2-div1-div1-span");
					h3.classList.add("events-main-section1-section1-article-div2-div1-div1-h3");
					p.classList.add("events-main-section1-section1-article-div2-div1--p");

					div4.classList.add("events-main-section1-section1-article-div2-div2");
					span4.classList.add("events-main-section1-section1-article-div2-div2-span");
					p2.classList.add("events-main-section1-section1-article-div2-div2-p");

					// adding text content to relevent elements 
					span1.textContent = `Event Date: ${articles.event_date}`;
					span2.textContent = articles.event_headline;
					h4.textContent = `Event Time: ${articles.event_time}`;
					span3.textContent = `Event Address:`;
					h3.textContent = articles.event_address
					p.textContent = `Event Type: ${articles.event_type}`;
					p2.textContent = articles.event_description;
					span4.textContent = "Event Description:";
				})
			}

			// events finished loading and NO events exist within db
			if(!state.events_loading && state.events.length === 0){

				const section = 
				document.getElementById("events-main-section1-section1");

				section.replaceChildren(document.getElementById("events-main-section1-section1-div2"));

				const div1 = document.createElement("div");
				const h3 = document.createElement("h3");

				section.appendChild(div1)
				div1.append(h3)

				div1.setAttribute("id","events-main-section1-section1-div1");
				h3.setAttribute("id","events-main-section1-section1-div1-h3");

				h3.textContent = "Currently No events to Display";
			}
		}
	}

	creating_and_render_event_categories = (state) => {

		// cache main html ul element
		const mainUl = 
		document.getElementById("events-main-section1-nav1-ul1-li-ul2");

		// if event_categories_loading is true 
		if(state.event_categories_loading){

			// hide any category divs if they exist
			const lis = 
			Array.from(
				document.getElementsByClassName("events-main-section1-nav1-ul1-li-ul-li2")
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
			document.getElementById("events-main-section1-nav1-ul1-li-ul-li1");

			// display loading li
			loading_li.style.display = 'block'

		}
		// if event_categories_loading is false
		else{

			// remove loading li 
			// cache loading li 
			const loading_li = 
			document.getElementById("events-main-section1-nav1-ul1-li-ul-li1");

			// if loading_li exists remove loading li
			if(loading_li){

				loading_li.style.display = 'none';
			}

			mainUl.replaceChildren(document.getElementById("events-main-section1-nav1-ul1-li-ul-li1"))
	

			// loop through each event_category and create li for main html 
			// ul element 
			state.event_categories.forEach((event_category)=>{

				// create elements
				const li = document.createElement("li");
				const p = document.createElement("p");

				// set element attributes
				li.setAttribute("class","events-main-section1-nav1-ul1-li-ul-li2");
				li.setAttribute("name",event_category);
				p.setAttribute("class","events-main-section1-nav1-ul1-li-ul-li-p");

				// set p textcontent
				p.textContent = event_category

				// appending created elements to dom 
				mainUl.append(li)
				li.append(p)
			})

		}

	}
		
	// adding event listeners to event categories
	events_main_section1_nav1_ul1_li_hover = (event_filter_function) => {

		// caching events_main_section1_nav1_ul1_li elements
		const mainli = 
		Array.from(
			document.getElementsByClassName("events-main-section1-nav1-ul1-li")
		);

		// loop through mainLis
		mainli.forEach((li)=>{


			// add event listsner to events_main_section1_nav1_ul1_li2
			if(li.id === "events_main_section1_nav1_ul1_li2"){

				const mainUl = 
				document.getElementById("events-main-section1-nav1-ul1-li-ul1");

				li.addEventListener("mouseenter",(event)=>{

					console.log("mainli1 mouse enter");

					mainUl.style.display = 'block'; 

					add_click_events(mainUl)
				})

				li.addEventListener("mouseleave", (event)=>{

					console.log("mainli1 mouse leave")

					mainUl.style.display = 'none';

				})

			}
			else if (li.id === "events_main_section1_nav1_ul1_li3") {

				const mainUl = 
				document.getElementById("events-main-section1-nav1-ul1-li-ul2");

				li.addEventListener("mouseenter",(event)=>{

					console.log("mainli1 mouse enter");

					mainUl.style.display = 'block'; 

					add_click_events(mainUl)
				})

				li.addEventListener("mouseleave", (event)=>{

					console.log("mainli2 mouse leave")

					mainUl.style.display = 'none';

				})

			}
		})

		const add_click_events = (mainUl) => {

	  		if (mainUl.id === "events-main-section1-nav1-ul1-li-ul1") {

	    		const subLis = 
	    		Array.from(document.getElementsByClassName("events-main-section1-nav1-ul1-li-ul-li1"));

			    subLis.forEach((subli) => {

			      if (!subli.dataset.listenerAdded) {   // prevent duplicates

			        subli.addEventListener("click", (event) => {

			          console.log(subli.getAttribute("name"));

			          event_filter_function(subli.getAttribute("name"))

			          mainUl.style.display = "none";
			        });

			        subli.dataset.listenerAdded = "true"; // mark as added
			      }

			    });
			}

	  		else if (mainUl.id === "events-main-section1-nav1-ul1-li-ul2") {

	   			const subLis = 
	   			Array.from(document.getElementsByClassName("events-main-section1-nav1-ul1-li-ul-li2"));

	    		subLis.forEach((subli) => {

	      			if (!subli.dataset.listenerAdded) {  // prevent duplicates

				        subli.addEventListener("click", (event) => {

				          console.log(subli.getAttribute("name"));

				          event_filter_function(subli.getAttribute("name"))

				          mainUl.style.display = "none";
				        });

				        subli.dataset.listenerAdded = "true"; // mark as added
	      			}
	    		});
	  		}
		};

	}


};