export class IndexView {
	constructor(){

		// caching elements that will be used within multiple view functions 

		// caching elements for index_main_article
		this.index_main_article1_div1_span=
		Array.from(document.getElementsByClassName("index-main-article1-div1-span"));

		this.index_main_article1_div2=
		document.getElementById("index-main-article1-div2");

		this.index_main_article1_div3=
		document.getElementById("index-main-article1-div3");

		this.index_main_article1_div4=
		document.getElementById("index-main-article1-div4");

		this.index_main_article1_div5_span=
		Array.from(document.getElementsByClassName("index-main-article1-div5-span"));

		// caching elements for index_main_section1
		this.index_main_section1_nav1_span1=
		Array.from(document.getElementsByClassName("index-main-section1-nav1-span1"));

		this.index_main_section1_div1=
		document.getElementById("index-main-section1-div1");

		this.index_main_section1_div2=
		document.getElementById("index-main-section1-div2");

		this.index_main_section1_div3=
		document.getElementById("index-main-section1-div3");

		// caching elements for add latest news and events
		this.index_main_section1_div1_div4 =
		Array.from(document.getElementsByClassName("index-main-section1-div1-div4"))

		this.events_main_div = document.getElementById("index-main-section1-div2");
		this.news_main_div = document.getElementById("index-main-section1-div1");

		// caching variables for index_main_article1 & section1 setinterval timers
		this.index_main_article_set_timeout = null
		this.index_main_section1_set_timeout = null

		// stopping multiple rerenders on state change for latest news and events
		this.stop_latest_news_rerendering = false;
		this.stop_latest_events_rerendering = false;


		// init function for view functions that dont require state
		this.init = () => {
		  	this.index_main_article1_slideshow();
		  	this.index_main_section1_slideshow();
		  	this.event_listeners_for_index_main_section1_and_article1_slideshow();
		}
	}

	// function for index_main_article1_slideshow
	index_main_article1_slideshow = () => {

		  // default number for slideshow to start on 
		  let number = 1;

		  // set interval function for slideshow (6 seconds)
		  this.index_main_article_set_timeout = setInterval(() => {
		  	console.log(`index-main-article1 slidwshow working`)
		    // Remove current selected classes from navbars
		    this.index_main_article1_div1_span.forEach((span,index) =>{
				
				span.classList.remove("index-main-article1-div1-span-selected");
		    });

		    this.index_main_article1_div5_span.forEach((span,index) => {

		    	span.classList.remove("index-main-article1-div5-span-selected");
			});

		    // Hide all article divs
		    this.index_main_article1_div2.style.display = 'none';
		    this.index_main_article1_div3.style.display = 'none';
		    this.index_main_article1_div4.style.display = 'none';

		    // Add selected class to correct navbars
		    this.index_main_article1_div1_span[number].classList.add("index-main-article1-div1-span-selected");
		    this.index_main_article1_div5_span[number].classList.add("index-main-article1-div5-span-selected");

		    // conditional statement to render correct article based of default number
		    switch (number) {
		      case 0:
		        this.index_main_article1_div2.style.display = 'block';
		        break;
		      case 1:
		        this.index_main_article1_div3.style.display = 'flex';
		        break;
		      case 2:
		        this.index_main_article1_div4.style.display = 'flex';
		        break;
		    }

		    // loop through 3 default numbers 
		    number = (number + 1) % 3;

		}, 14000);
	};

	// function for index_main_section1_slideshow
	index_main_section1_slideshow = () => {

		  // default number for slideshow to start on 
		  let number = 1;

		  // set interval function for slideshow (8 seconds)
		  this.index_main_section1_set_timeout = setInterval(() => {
		  	console.log(`index-main-section1 slidwshow working`)
		    // Remove current selected classes from navbar
		    this.index_main_section1_nav1_span1.forEach((span,index) =>{
				
				span.classList.remove("index-main-section1-nav1-span1-selected");
		    });

		    // Hide all article divs
		    this.index_main_section1_div1.style.display = 'none';
		    this.index_main_section1_div2.style.display = 'none';
		    this.index_main_section1_div3.style.display = 'none';

		    // Add selected class to correct navbars
		    this.index_main_section1_nav1_span1[number].classList.add("index-main-section1-nav1-span1-selected");

		    // conditional statement to render correct article based of default number
		    switch (number) {
		      case 0:
		        this.index_main_section1_div1.style.display = 'block';
		        break;
		      case 1:
		        this.index_main_section1_div2.style.display = 'block';
		        break;
		      case 2:
		        this.index_main_section1_div3.style.display = 'block';
		        break;
		    }

		    // loop through 3 default numbers 
		    number = (number + 1) % 3;

		},12000);
	};

	// function to add eventlisteners for index_main_section1 & article1
	// to click selected articles and cancel slideshow
	event_listeners_for_index_main_section1_and_article1_slideshow = () => {

		// event listeners for index_main_article navbar
		this.index_main_article1_div1_span.forEach((span)=>{

			span.addEventListener("click",()=>{

				this.index_main_article1_div1_span.forEach((span)=>{
			     	span.classList.remove("index-main-article1-div1-span-selected");
			    })

		      	this.index_main_article1_div5_span.forEach((span)=>{
		      		span.classList.remove("index-main-article1-div5-span-selected");
		      	})

		      	this.index_main_article1_div2.style.display = 'none';
		    	this.index_main_article1_div3.style.display = 'none';
		    	this.index_main_article1_div4.style.display = 'none';

		    	clearInterval(this.index_main_article_set_timeout);

			    switch (span.id) {
			      case "index-main-article1-div1-span1":

			      	span.classList.add("index-main-article1-div1-span-selected");

			      	this.index_main_article1_div2.style.display = 'block'

			      	this.index_main_article1_div5_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div5-span1"){
			      			span.classList.add("index-main-article1-div5-span-selected");
			      		}
		      		})
			        break;
			      case "index-main-article1-div1-span2":

			      	span.classList.add("index-main-article1-div1-span-selected");

			      	this.index_main_article1_div3.style.display = 'flex'

			      	this.index_main_article1_div5_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div5-span2"){
			      			span.classList.add("index-main-article1-div5-span-selected");
			      		}
		      		})
			        break;
			      case "index-main-article1-div1-span3":

			      	span.classList.add("index-main-article1-div1-span-selected");

			      	this.index_main_article1_div4.style.display = 'flex'

			      	this.index_main_article1_div5_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div5-span3"){
			      			span.classList.add("index-main-article1-div5-span-selected");
			      		}
		      		})
			        break;
			    }
			})
		})

		// event listeners for index_main_article footer
		this.index_main_article1_div5_span.forEach((span)=>{
      		
      		span.addEventListener("click", ()=>{

				this.index_main_article1_div1_span.forEach((span)=>{
			     	span.classList.remove("index-main-article1-div1-span-selected");
			    })

		      	this.index_main_article1_div5_span.forEach((span)=>{
		      		span.classList.remove("index-main-article1-div5-span-selected");
		      	})

		      	this.index_main_article1_div2.style.display = 'none';
		    	this.index_main_article1_div3.style.display = 'none';
		    	this.index_main_article1_div4.style.display = 'none';

		    	clearInterval(this.index_main_article_set_timeout);

			    switch (span.id) {
			      case "index-main-article1-div5-span1":

			      	span.classList.add("index-main-article1-div5-span-selected");

			      	this.index_main_article1_div2.style.display = 'block'

			      	this.index_main_article1_div1_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div1-span1"){
			      			span.classList.add("index-main-article1-div1-span-selected");
			      		}
		      		})
			        break;
 				  case "index-main-article1-div5-span2":

			      	span.classList.add("index-main-article1-div5-span-selected");

			      	this.index_main_article1_div3.style.display = 'flex'

			      	this.index_main_article1_div1_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div1-span2"){
			      			span.classList.add("index-main-article1-div1-span-selected");
			      		}
		      		})
			        break;
 				  case "index-main-article1-div5-span3":

			      	span.classList.add("index-main-article1-div5-span-selected");

			      	this.index_main_article1_div4.style.display = 'flex'

			      	this.index_main_article1_div1_span.forEach((span)=>{
			      		if(span.id === "index-main-article1-div1-span3"){
			      			span.classList.add("index-main-article1-div1-span-selected");
			      		}
		      		})
			        break;
			    }
      		})
      	})

		// event listeners for index_main_section1
		this.index_main_section1_nav1_span1.forEach((span)=>{

			span.addEventListener("click",()=>{

				this.index_main_section1_nav1_span1.forEach((span)=>{
					span.classList.remove("index-main-section1-nav1-span1-selected");
				})

				this.index_main_section1_div1.style.display = 'none';
				this.index_main_section1_div2.style.display = 'none';
				this.index_main_section1_div3.style.display = 'none';

				clearInterval(this.index_main_section1_set_timeout)

			    switch (span.id) {
			      case "index-main-section1-nav1-span1":

			      	span.classList.add("index-main-section1-nav1-span1-selected");

			      	this.index_main_section1_div1.style.display = 'block';
			        break;
			      case "index-main-section1-nav1-span2":

			      	span.classList.add("index-main-section1-nav1-span1-selected");

			      	this.index_main_section1_div2.style.display = 'block';
			        break;
			      case "index-main-section1-nav1-span3":

			      	span.classList.add("index-main-section1-nav1-span1-selected");

			      	this.index_main_section1_div3.style.display = 'flex';
			      	
			        break;
			    }
			})
		})
	}

	// function to add latest news/events on homepage
	add_news_and_events = (state) =>{

		if (state.events_and_news_table.loading){

			this.index_main_section1_div1_div4.forEach((div)=>{
				div.style.display = 'flex';
			})
		}
		else{

			this.index_main_section1_div1_div4.forEach((div)=>{
				div.style.display = 'none';
			})

			if(state.events_and_news_table.events_table.length > 0 ||
				state.events_and_news_table.news_table.length > 0){

				if(state.events_and_news_table.events_table.length > 0 &&
					!this.stop_latest_events_rerendering){

					state.events_and_news_table.events_table.forEach((event)=>{


					const div1 = document.createElement("div");
					const div2 = document.createElement("div");
					const div3 = document.createElement("div");
					const h4 = document.createElement("h4");
					const h5 = document.createElement("h5");
					const p = document.createElement("p");
					const a = document.createElement("a");
					const span = document.createElement("span");

					this.events_main_div.append(div1);
					div1.append(div2,div3);
					div2.append(span,h4);
					div3.append(h5,a);
					a.appendChild(p);

					div1.classList.add("index-main-section1-div1-div1");
					div2.classList.add("index-main-section1-div1-div1-div1");
					h4.classList.add("index-main-section1-div1-div1-div1-h4");
					span.classList.add("index-main-section1-div1-div1-div1-h4-span");
					div3.classList.add("index-main-section1-div1-div1-div2");
					h5.classList.add("index-main-section1-div1-div1-div2-h5");
					a.classList.add("index-main-section1-div1-div1-div2-a");
					a.setAttribute("href","./events.html")
					p.classList.add("index-main-section1-div1-div1-div2-a-p");

					span.textContent = `${event.event_headline}:`;
					h4.textContent = event.event_description;
					h5.textContent=event.event_date;
					p.textContent = `Click here for more Information`;

				})

				const div = document.createElement("div");
				const a = document.createElement("a");
				this.events_main_div.append(div)
				div.append(a)
				div.classList.add("index-main-section1-div1-div2");
				a.classList.add("index-main-section1-div1-div2-a");
				a.setAttribute("href", "./events.html")
				a.textContent = `Click here for More Events`;

				this.stop_latest_events_rerendering = true;
			}
			if(state.events_and_news_table.news_table.length > 0 &&
				!this.stop_latest_news_rerendering){


					state.events_and_news_table.news_table.forEach((news)=>{

					const div1 = document.createElement("div");
					const div2 = document.createElement("div");
					const div3 = document.createElement("div");
					const h4 = document.createElement("h4");
					const h5 = document.createElement("h5");
					const p = document.createElement("p");
					const a = document.createElement("a");
					const span = document.createElement("span");

					this.news_main_div.append(div1);
					div1.append(div2,div3);
					div2.append(span,h4);
					div3.append(h5,a);
					a.appendChild(p);

					div1.classList.add("index-main-section1-div1-div1");
					div2.classList.add("index-main-section1-div1-div1-div1");
					h4.classList.add("index-main-section1-div1-div1-div1-h4");
					span.classList.add("index-main-section1-div1-div1-div1-h4-span");
					div3.classList.add("index-main-section1-div1-div1-div2");
					h5.classList.add("index-main-section1-div1-div1-div2-h5");
					a.classList.add("index-main-section1-div1-div1-div2-a");
					a.setAttribute("href","./events.html")
					p.classList.add("index-main-section1-div1-div1-div2-a-p");

					span.textContent = `${news.news_headline}:`;
					h4.textContent = news.news_article;
					h5.textContent=news.news_date;
					p.textContent = `Click here for more Information`;

				})

				const div = document.createElement("div");
				const a = document.createElement("a");
				this.news_main_div.append(div)
				div.append(a)
				div.classList.add("index-main-section1-div1-div2");
				a.classList.add("index-main-section1-div1-div2-a");
				a.setAttribute("href", "./news.html")
				a.textContent = `Click here for More News`;

				this.stop_latest_news_rerendering = true;
			}
		}
	else{

			this.index_main_section1_div1_div4.forEach((div)=>{
				div.style.display = 'none';
			})

			if(state.events_and_news_table.events_table.length === 0 ||
				state.events_and_news_table.news_table.length === 0) {

				if(state.events_and_news_table.events_table.length === 0 &&
					!this.stop_latest_events_rerendering){
					const div = 
					document.createElement("div");
					const h4 = 
					document.createElement("div");

					this.events_main_div.append(div);
					div.append(h4)

					div.classList.add("index-main-section1-div1-div3");
					div.setAttribute("id", "no-events-display")
					h4.classList.add("index-main-section1-div1-div3-h4")
					h4.textContent = "Currently No Events to Display";

					this.stop_latest_events_rerendering = true
				}
				if(state.events_and_news_table.news_table.length === 0 &&
					!this.stop_latest_news_rerendering ) {

					const div = 
					document.createElement("div");
					const h4 = 
					document.createElement("div");

					this.news_main_div.append(div);
					div.append(h4)

					div.classList.add("index-main-section1-div1-div3");
					div.setAttribute("id", "no-news-display")
					h4.classList.add("index-main-section1-div1-div3-h4")
					h4.textContent = "Currently No News to Display";

					this.stop_latest_news_rerendering = true;
				}

			}

		}
		
		}

	}

	display_user_email = (state) => {

		console.log(state.user_email)

		// if loading is true
		if(state.user_email.loading){

			const index_main_section1_div3_span2 = 
			document.getElementById("index-main-section1-div3-span2");

			const index_main_section1_div3_span2_h5 = 
			document.getElementById("index-main-section1-div3-span2-h5");

			const loading = 
			document.getElementById("index-main-section1-div3-span2-div1");

			index_main_section1_div3_span2.style.display = "flex";

			index_main_section1_div3_span2_h5.style.display = 'none';

			loading.style.display = 'block';
		}
		// if not loading 
		else{
			// if not loading and email sucessfully submitted
			if(!state.user_email.loading && 
				state.user_email.user_email_submitted){

				const index_main_section1_div3_span1_input1 = 
				document.getElementById("index-main-section1-div3-span1-input1");

				const index_main_section1_div3_span2 = 
				document.getElementById("index-main-section1-div3-span2");

				const index_main_section1_div3_span2_h5 = 
				document.getElementById("index-main-section1-div3-span2-h5");

				const loading = 
				document.getElementById("index-main-section1-div3-span2-div1");

				index_main_section1_div3_span2.style.display = "flex";

				index_main_section1_div3_span2_h5.style.display = 'flex';

				loading.style.display = 'none';

				index_main_section1_div3_span2_h5.classList
				.remove("index-main-section1-div3-span2-h5-error");

				index_main_section1_div3_span2_h5.classList
				.add("index-main-section1-div3-span2-h5-submitted");

				index_main_section1_div3_span2_h5.textContent = 
				`Email Successfully submitted: ${state.user_email.user_email_address}`;

				index_main_section1_div3_span1_input1.value ='';
		}
		// if not loading and email NOT sucessfully submitted
		else{
				if(!state.user_email.loading && 
				state.user_email.user_email_submitted === false){

					const index_main_section1_div3_span1_input1 = 
					document.getElementById("index-main-section1-div3-span1-input1");

					const index_main_section1_div3_span2 = 
					document.getElementById("index-main-section1-div3-span2");

					const index_main_section1_div3_span2_h5 = 
					document.getElementById("index-main-section1-div3-span2-h5");

					const loading = 
					document.getElementById("index-main-section1-div3-span2-div1");

					index_main_section1_div3_span2.style.display = "flex";

					index_main_section1_div3_span2_h5.style.display = 'flex';

					loading.style.display = 'none';

					index_main_section1_div3_span2_h5.classList
					.remove("index-main-section1-div3-span2-h5-submitted");

					index_main_section1_div3_span2_h5.classList
					.add("index-main-section1-div3-span2-h5-error");

					index_main_section1_div3_span2_h5.textContent 
					= `Error Submitting Email`

					index_main_section1_div3_span1_input1.value ='';
				}
			}
		}
	}

	// function to send email input value to model 
	submit_user_email = (controllerFunction)=>{

		// cache input and btn
		const index_main_section1_div3_span1_btn1 = 
		document.getElementById("index-main-section1-div3-span1-btn1")

		const index_main_section1_div3_span1_input1 =
		document.getElementById("index-main-section1-div3-span1-input1");

		// event listener for btn
		index_main_section1_div3_span1_btn1.addEventListener("click", ()=>{

			// if successful email enter
			if(
				index_main_section1_div3_span1_input1.value.length > 0 &&
				index_main_section1_div3_span1_input1.value.includes("@") &&
				index_main_section1_div3_span1_input1.value.includes(".") &&
				index_main_section1_div3_span1_input1.value.length > 5
			){
				controllerFunction(index_main_section1_div3_span1_input1.value.trim());
			}
			else{
				const index_main_section1_div3_span1_input1 = 
				document.getElementById("index-main-section1-div3-span1-input1");

				const index_main_section1_div3_span2 = 
				document.getElementById("index-main-section1-div3-span2");

				const index_main_section1_div3_span2_h5 = 
				document.getElementById("index-main-section1-div3-span2-h5");

				const loading = 
				document.getElementById("index-main-section1-div3-span2-div1");

				index_main_section1_div3_span2.style.display = "flex";

				index_main_section1_div3_span2_h5.style.display = 'flex';

				loading.style.display = 'none';

				index_main_section1_div3_span2_h5.classList
				.remove("index-main-section1-div3-span2-h5-submitted");
				
				index_main_section1_div3_span2_h5.classList
				.add("index-main-section1-div3-span2-h5-error");

				index_main_section1_div3_span2_h5.textContent 
				= `Error Submitting Email ${index_main_section1_div3_span1_input1.value}`

				index_main_section1_div3_span1_input1.value ='';
			}
		})
	}

	// function for resident in
	render_images = (images) => {
	  const img1 = document.getElementById("index-section2-div2-section1-div-img1");
	  const img2 = document.getElementById("index-section2-div2-section1-div-img2");

	  // Add fade class
	  img1.classList.add("fade");
	  img2.classList.add("fade");

	  // Split arrays
	  const array1 = images.filter(
	    (img) =>
	      img.image_dev_url !== "http://localhost:3001/images/resident-involvment-images/resident-involvment8.webp" &&
	      img.image_dev_url !== "http://localhost:3001/images/resident-involvment-images/resident-involvment9.webp"
	  );

	  const array2 = images.filter(
	    (img) =>
	      img.image_dev_url === "http://localhost:3001/images/resident-involvment-images/resident-involvment8.webp" ||
	      img.image_dev_url === "http://localhost:3001/images/resident-involvment-images/resident-involvment9.webp"
	  );

	  // Helper to choose URL
	  const getSrc = (img) =>
	    process.env.NODE_ENV === "production" ? img.image_prod_url : img.image_dev_url;

	  // --- Smooth update function ---
	  const updateImage = (imgElement, newSrc) => {
	    imgElement.classList.add("hide"); // fade out
	    setTimeout(() => {
	      imgElement.src = newSrc;       // change src after fade out
	      imgElement.classList.remove("hide"); // fade back in
	    }, 1000); // matches CSS transition duration
	  };

	  // --- img1 loop (every 7s through array1) ---
	  let i1 = 0;
	  if (array1.length > 0) {
	    img1.src = getSrc(array1[i1]);
	    setInterval(() => {
	      i1 = (i1 + 1) % array1.length;
	      updateImage(img1, getSrc(array1[i1]));
	    }, 5000);
	  }

	  // --- img2 loop (every 10s through array2) ---
	  let i2 = 0;
	  if (array2.length > 0) {
	    img2.src = getSrc(array2[i2]);
	    setInterval(() => {
	      i2 = (i2 + 1) % array2.length;
	      updateImage(img2, getSrc(array2[i2]));
	    }, 15000);
	  }
	};

	render_editable_page_elements = (state) => {

		//caching html elements
		const a_tag1 = document.getElementById("a_tag1");
		const a_tag2 = document.getElementById("a_tag2");

		const about_estate_text_main_div = 
		document.getElementById("index-section3-article1-div1");

		const about_estate_images_main_div = 
		document.getElementById("index-section3-article1-div2");

		const service_images_main_div1 = 
		document.getElementById("index-section1-section1-div1");
		const service_images_main_div2 = 
		document.getElementById("index-section1-section1-div2");

		// if elements content is loading
		if(state.index_page_elements.loading){

			console.log("loading")

			// creating loading divs,setting attributes and appending to dom
			const a_tag1_loading = 
			document.createElement("div");
			a_tag1_loading.classList.add("loading", "index-main-atag-loading");
			a_tag1.replaceChildren();
			a_tag1.appendChild(a_tag1_loading)

			const a_tag2_loading = 
			document.createElement("div");
			a_tag2_loading.classList.add("loading", "index-main-atag-loading");
			a_tag2.replaceChildren();
			a_tag2.appendChild(a_tag2_loading);

			const loadingDiv = document.getElementById("estates_text-loading");
			if(!loadingDiv){
				const about_estate_text_main_div_loading = 
				document.createElement("div");
				about_estate_text_main_div_loading.classList.add("loading");
				about_estate_text_main_div_loading.setAttribute("id", "estates_text-loading");
				about_estate_text_main_div.appendChild(about_estate_text_main_div_loading);

			}

			const about_estate_images_main_div_loading = 
			document.createElement("div");
			about_estate_images_main_div_loading.classList.add("loading");
			about_estate_images_main_div.replaceChildren();
			about_estate_images_main_div.appendChild(about_estate_images_main_div_loading);

			const service_images_main_div_loading = 
			document.createElement("div");
			service_images_main_div_loading.classList.add("loading");
			service_images_main_div1.replaceChildren();
			service_images_main_div2.replaceChildren();
			service_images_main_div1.appendChild(service_images_main_div_loading);
			service_images_main_div2.appendChild(service_images_main_div_loading.cloneNode(true));

		}
		// if elements are loaded
		else{

			// set a_tag elements
			state.index_page_elements.a_tag_elements.forEach((a_tag, index)=>{

				if(a_tag.id === "a_tag1" ){

					a_tag1.replaceChildren();

					a_tag1.setAttribute("href", process.env.NODE_ENV === "production" ? a_tag.production_src : a_tag.development_src)

					const p = document.createElement("p");

					p.classList.add("index-main-article1-div2-a1-p");

					p.textContent = a_tag.title

					a_tag1.appendChild(p)

					console.log(a_tag1)
				}
				else if(a_tag.id === "a_tag2"){
					a_tag2.replaceChildren();

					a_tag2.setAttribute("href", process.env.NODE_ENV === "production" ? a_tag.production_src : a_tag.development_src)

					const p = document.createElement("p");

					p.classList.add("index-main-article1-div2-a1-p");

					p.textContent = a_tag.title

					a_tag2.appendChild(p)
				}
				return
			})

			// set about_estate_text text = 
			const estate_text_p =
			document.createElement("p");
			estate_text_p.setAttribute("id", state.index_page_elements.estate_elements.estate_text.id)
			estate_text_p.textContent = state.index_page_elements.estate_elements.estate_text;
			const loadingDiv = document.getElementById("estates_text-loading");
			console.log(loadingDiv)
			about_estate_text_main_div.removeChild(loadingDiv);
			about_estate_text_main_div.appendChild(estate_text_p);

			// set about_estate_images 
			about_estate_images_main_div.replaceChildren();
			state.index_page_elements.estate_elements.estate_images.forEach((img)=>{

				if(img.id === "index-section3-article1-div1-img1"){

					const newImg = document.createElement("img");
					newImg.setAttribute("id", img.id);
					newImg.setAttribute("src", process.env.NODE_ENV === "production"? img.production_src : img.development_src)
					about_estate_images_main_div.appendChild(newImg)
				}

				else if (img.id === "index-section3-article1-div1-img2"){
					const newImg = document.createElement("img");
					newImg.setAttribute("id", img.id);
					newImg.setAttribute("src", process.env.NODE_ENV === "production"? img.production_src : img.development_src)
					about_estate_images_main_div.appendChild(newImg)
				}
				return
			})

			// set service_images
			service_images_main_div1.replaceChildren();
			service_images_main_div2.replaceChildren();
			state.index_page_elements.service_images.forEach((newImg)=>{

				const set_service_images_main_div1 = (newImg) =>{
					const a = document.createElement("a");
					const img = document.createElement("img");
					const p = document.createElement("p");

					a.classList.add("index-section1-section1-div-a");
					a.setAttribute("href", "./services.html");
					img.classList.add("index-section1-section1-div-a-img");
					img.setAttribute("src", process.env.NODE_ENV === "production" ? newImg.production_src : newImg.development_src)
					img.setAttribute("id", newImg.id)
					p.classList.add("index-section1-section1-div-a-p");

					p.textContent = newImg.title

					a.append(img,p)
					service_images_main_div1.appendChild(a)
				}

				const set_service_images_main_div2 = (newImg) =>{
					const a = document.createElement("a");
					const img = document.createElement("img");
					const p = document.createElement("p");

					a.classList.add("index-section1-section1-div-a");
					a.setAttribute("href", "./services.html");
					img.classList.add("index-section1-section1-div-a-img");
					img.setAttribute("src", process.env.NODE_ENV === "production" ? newImg.production_src : newImg.development_src)
					img.setAttribute("id", newImg.id)
					p.classList.add("index-section1-section1-div-a-p");

					p.textContent = newImg.title

					a.append(img,p)
					service_images_main_div2.appendChild(a)
				}

				switch(newImg.id){
					case "index-section1-section1-div-a-img-r&m":
						set_service_images_main_div1(newImg);
						break;
					case "index-section1-section1-div-a-img-movp":
						set_service_images_main_div1(newImg);
						break;
					case "index-section1-section1-div-a-img-caec":
						set_service_images_main_div1(newImg);
						break;
					case "index-section1-section1-div-a-img-taem":
						set_service_images_main_div1(newImg);
						break;
					case "index-section1-section1-div-a-img-lettings":
						set_service_images_main_div2(newImg);
						break;
					case "index-section1-section1-div-a-img-ha":
						set_service_images_main_div2(newImg);
						break;
					case "index-section1-section1-div-a-img-governance":
						set_service_images_main_div2(newImg);
						break;
					case "index-section1-section1-div-a-img-rs":
						set_service_images_main_div2(newImg);
						break;
				}
			})

		}

	}
}
