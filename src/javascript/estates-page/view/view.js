export class Estates_view{

	constructor(){

		// stopping multiple re renders after initial render of elements
		this.initial_elements_render = false;

		this.estate_element_images = [];

		this.current_image_index = {}

		this.slideshowIntervals = {};
	}

	render_page_elements = (state) => {

		// caching parent elements of page elements
		const estates_main_section1 = 
		document.getElementById("estates-main-section1");

		const estates_main_text_parent_div = 
		document.getElementById("estates-main-article1");

		// if elements are loading 
		if(state.loading){

			// estates main text loading 
			const estates_main_text_loading = 
			document.createElement("div");
			estates_main_text_loading
			.setAttribute("id", "estates-main-article1-p1-loading");
			estates_main_text_loading.classList.add("loading");
			estates_main_text_parent_div.appendChild(estates_main_text_loading)

			//estates main article loading
			const estates_main_section1_loading = 
			document.createElement("div");
			estates_main_section1_loading
			.setAttribute("id", "estates-main-section1-loading");
			estates_main_section1_loading.classList.add("loading");
			estates_main_section1.appendChild(estates_main_section1_loading)

		}
		// if elements have finished loading 
		else{

		    // remove loading elements
		    const estates_main_text_loading = 
		  	document.getElementById("estates-main-article1-p1-loading");
		  	const estates_main_section1_loading = 
		  	document.getElementById("estates-main-section1-loading");
		  	estates_main_text_loading.remove();
		  	estates_main_section1_loading.remove();

			// if estate_elements & estate_main_text exist
			if (
			  Array.isArray(state.estate_elements) &&
			  state.estate_elements.length > 0 &&
			  state.estate_elements.every(el =>
			    typeof el.estate_title === "string" &&
			    Array.isArray(el.elements) &&
			    Array.isArray(el.images)
			  ) &&
			  state.estate_main_text &&
			  typeof state.estate_main_text === "object" &&
			  typeof state.estate_main_text.id === "string" &&
			  typeof state.estate_main_text.text === "string" &&
			  this.initial_elements_render === false
			) {

			console.log(state.estate_main_text)

			  // create estates main text
			  const main_text_p = document.createElement("p");
			  main_text_p.setAttribute("id", state.estate_main_text.id);
			  // formatting text 
			  const text = state.estate_main_text.text;
			  const sentences = text.split(/(?<=\.)\s+(?=[A-Z])/);
			  main_text_p.textContent = '';
			  sentences.forEach((sentence, index) => {
				  const textNode = document.createTextNode(sentence);
				  main_text_p.appendChild(textNode);
				  
				  // Add a line break after every sentence except the last
				  if (index < sentences.length - 1) {
				    main_text_p.appendChild(document.createElement("br"));
				    main_text_p.appendChild(document.createElement("br"));
				  }
			   });
			  estates_main_text_parent_div.appendChild(main_text_p);

			  // create article divs
				state.estate_elements.forEach((element)=>{

					const article = document.createElement("article");

					const mainDiv1 = document.createElement("div");
					const mainDiv2 = document.createElement("div");

					const mainDiv1_h3 = document.createElement("h3");
					const mainDiv1_p = document.createElement("p");
					const mainDiv1_div1 = document.createElement("div");
					const mainDiv1_div2 = document.createElement("div");

					const mainDiv1_div1_div1 = document.createElement("div");
					const mainDiv1_div1_div2 = document.createElement("div");

					const mainDiv1_div1_div1_a1 = document.createElement("a");
					const mainDiv1_div1_div1_a2 = document.createElement("a");
					const mainDiv1_div1_div2_p1 = document.createElement("p");
					const mainDiv1_div1_div2_p2 = document.createElement("p");

					const mainDiv2_div1 = document.createElement("div");

					const mainDiv2_div1_div1 = document.createElement("div");
					const mainDiv2_div1_div2 = document.createElement("div");
					const mainDiv2_div1_div3 = document.createElement("div");

					// adding relevant attributes 
					article.setAttribute("id", element.estate_title)
					article.classList.add("estates-main-section1-article1");

					mainDiv1.classList.add("estates-main-section1-article1-div1");
					mainDiv2.classList.add("estates-main-section1-article1-div2");

					mainDiv1_h3.setAttribute("id", `${element.elements[0].estate_id}_title`);
					mainDiv1_h3.classList.add("estates-main-section1-article1-div-h3");
					mainDiv1_p.setAttribute("id",`${element.elements[0].estate_id}_desc`);
					mainDiv1_p.classList.add("estates-main-section1-article1-div-p");
					mainDiv1_div1.classList.add("estates-main-section1-article1-div-div1");
					mainDiv1_div2.classList.add("estates-main-section1-article1-div-div1");

					mainDiv1_div1_div1.classList.add("estates-main-section1-article1-div-div1");
					mainDiv1_div1_div2.classList.add("estates-main-section1-article1-div2-div2-div1");

					mainDiv1_div1_div1_a1.setAttribute("id", `${element.elements[0].estate_id}_google_maps`)
					mainDiv1_div1_div1_a1.setAttribute("href", element.elements[0].estate_google_maps_url)
					mainDiv1_div1_div1_a1.setAttribute("target", "_blank")
					mainDiv1_div1_div1_a1.classList.add("estates-main-section1-article1-div2-div2-a");
					mainDiv1_div1_div1_a2.setAttribute("id", `${element.elements[0].estate_id}_google_street`)
					mainDiv1_div1_div1_a2.setAttribute("href", element.elements[0].estate_google_street_url)
					mainDiv1_div1_div1_a2.setAttribute("target", "_blank")
					mainDiv1_div1_div1_a2.classList.add("estates-main-section1-article1-div2-div2-a");
					mainDiv1_div1_div2_p1.classList.add("estates-main-section1-article1-div2-div2-span1-p");
					mainDiv1_div1_div2_p2.classList.add("estates-main-section1-article1-div2-div2-span1-p2");
					mainDiv1_div1_div2_p2.setAttribute("id", `${element.elements[0].estate_id}_address`);

					mainDiv2_div1.classList.add("estates-main-section1-article1-div2-div1");
					mainDiv2_div1.setAttribute("id", `${element.estate_title}_img_div`)

					mainDiv2_div1_div1.classList.add("estates-main-section1-article1-div2-div1-img-backward");
					mainDiv2_div1_div1.setAttribute("id", `${element.estate_title}_div_backward`)
					mainDiv2_div1_div2.classList.add("estates-main-section1-article1-div2-div1-img-forward");
					mainDiv2_div1_div2.setAttribute("id", `${element.estate_title}_div_forward`)
					mainDiv2_div1_div3.classList.add("estates-main-section1-article1-div2-div1-img-footer");
					mainDiv2_div1_div3.setAttribute("id", `${element.estate_title}_div_footer`)

					// adding text content 
					mainDiv1_h3.textContent = element.elements[0].estate_title;

						// formatting text 
					  const text = element.elements[0].estate_text;
					  const sentences = text.split(/(?<=\.)\s+(?=[A-Z])/);
					  mainDiv1_p.textContent = '';
					  sentences.forEach((sentence, index) => {
						  const textNode = document.createTextNode(sentence);
						  mainDiv1_p.appendChild(textNode);
						  
						  // Add a line break after every sentence except the last
						  if (index < sentences.length - 1) {
						    mainDiv1_p.appendChild(document.createElement("br"));
						    mainDiv1_p.appendChild(document.createElement("br"));
						  }
					   });

					mainDiv1_div1_div1_a1.textContent = "Google Maps Location";
					mainDiv1_div1_div1_a2.textContent = "Google Street Location";
					mainDiv1_div1_div2_p1.textContent = "Address:";
					mainDiv1_div1_div2_p2.textContent = element.elements[0].estate_address;
					mainDiv2_div1_div1.textContent = "<";
					mainDiv2_div1_div2.textContent = ">";

					// appending elements
					estates_main_section1.appendChild(article);
					article.append(mainDiv1,mainDiv2);
					mainDiv1.append(mainDiv1_h3,mainDiv1_p,mainDiv1_div1,mainDiv1_div2);
					mainDiv2.appendChild(mainDiv2_div1);
					mainDiv1_div1.appendChild(mainDiv1_div1_div1);
					mainDiv1_div2.appendChild(mainDiv1_div1_div2);
					mainDiv1_div1_div1.append(mainDiv1_div1_div1_a1,mainDiv1_div1_div1_a2)
					mainDiv1_div1_div2.append(mainDiv1_div1_div2_p1,mainDiv1_div1_div2_p2)
					mainDiv2.appendChild(mainDiv2_div1);
					mainDiv2_div1.append(mainDiv2_div1_div1,mainDiv2_div1_div2,mainDiv2_div1_div3);

					const images_object = {};

					let image_index = 1;

					// creating image elements & appending first image
					element.images.forEach((image)=>{

						const img = document.createElement("img");
						img.classList.add("estates-main-section1-article1-div2-div1-img");
						img.setAttribute("id", `${element.estate_title}_img_${image_index}`)
						img.setAttribute("src", process.env.NODE_ENV === "production" ? 
							image.estate_image_production_url: image.estate_image_development_url 
						)

					    if (!images_object[image.estate_category]) {
					      images_object[image.estate_category] = [];
					    }

						images_object[image.estate_category].push(img)

						image_index = image_index +1;

						console.log(image_index)
					
					})

					this.estate_element_images = [...this.estate_element_images,images_object]
					console.log(this.estate_element_images)
				})

				this.initial_elements_render = true;
				this.autochange_img_and_forward_and_backward_event_listener();
			} 
			// if estate_elements & estate_main_text DOESNT exist
			else {

				// caching parent containers 
				const main_p_article = document.getElementById("estates-main-article1");
				const main_p_section = document.getElementById("estates-main-section1");
				const p = document.createElement("p");
				const p2 = document.createElement("p");

				p.setAttribute("id", "estates-main-article1-p1");
				p.textContent = "Currently no information about our estates, Please visit Later";
				p2.setAttribute("id", "estates-main-section1-p1");
				p2.textContent = "Currently no information about our estates, Please visit Later";

				main_p_article.appendChild(p);
				main_p_section.appendChild(p2);

			  
			  console.error("Invalid or missing data");
			}

		}
	}

	autochange_img_and_forward_and_backward_event_listener = () => {
	  // ensure trackers exist
	  this.slideshowIntervals = this.slideshowIntervals || {};
	  this.current_image_index = this.current_image_index || {};

	  const articles = Array.from(document.getElementsByClassName("estates-main-section1-article1"));

	  const change_image_id = (category, change_image) => {
	    // clear any existing interval for this category first
	    if (this.slideshowIntervals[category]) {
	      clearInterval(this.slideshowIntervals[category]);
	    }
	    const id = setInterval(change_image, 10000);
	    this.slideshowIntervals[category] = id;
	  };

	  // fadeSwap: fade out current image, then insert & fade in new image
	  const fadeSwap = (imgDiv, sourceImgElement) => {
	    const oldImg = imgDiv.querySelector(".estates-main-section1-article1-div2-div1-img");
	    const newImg = sourceImgElement.cloneNode(true);
	    newImg.classList.add("estates-main-section1-article1-div2-div1-img");
	    newImg.classList.remove("show"); // start hidden

	    const TRANS_MS = 1000; // must match CSS transition duration (500ms)

	    if (oldImg) {
	      // when old finishes fading out, remove it and insert new
	      const onOldTransitionEnd = () => {
	        oldImg.removeEventListener("transitionend", onOldTransitionEnd);
	        if (oldImg.parentNode) oldImg.parentNode.removeChild(oldImg);

	        imgDiv.prepend(newImg);
	        // ensure browser registers insertion, then add show to fade in
	        requestAnimationFrame(() => newImg.classList.add("show"));
	      };

	      // start fade-out
	      oldImg.classList.remove("show");
	      oldImg.addEventListener("transitionend", onOldTransitionEnd);

	      // fallback in case transitionend doesn't fire
	      setTimeout(() => {
	        if (document.body.contains(oldImg)) {
	          oldImg.removeEventListener("transitionend", onOldTransitionEnd);
	          if (oldImg.parentNode) oldImg.parentNode.removeChild(oldImg);
	          imgDiv.prepend(newImg);
	          requestAnimationFrame(() => newImg.classList.add("show"));
	        }
	      }, TRANS_MS + 100);

	    } else {
	      // no old image, just insert and fade in
	      imgDiv.prepend(newImg);
	      requestAnimationFrame(() => newImg.classList.add("show"));
	    }
	  };

	  articles.forEach((article) => {
	    // for each article find the matching images array
	    this.estate_element_images.forEach((img_cat) => {
	      const categoryName = Object.keys(img_cat)[0]; // string
	      if (categoryName === article.id) {
	        const imagesArray = img_cat[categoryName]; // array of HTMLImageElement
	        if (!Array.isArray(imagesArray) || imagesArray.length === 0) return;

	        const imgDiv = document.getElementById(`${article.id}_img_div`);
	        if (!imgDiv) return;

	        // initialise index and show first image immediately
	        this.current_image_index[categoryName] = 0;
	        const firstImageClone = imagesArray[0].cloneNode(true);
	        firstImageClone.classList.add("estates-main-section1-article1-div2-div1-img", "show");
	        imgDiv.prepend(firstImageClone);

	        // slideshow change function: show next image (wrap)
	        const change_image = () => {
	          const len = imagesArray.length;
	          if (len <= 1) return; // nothing to rotate
	          const nextIndex = (this.current_image_index[categoryName] + 1) % len;
	          const nextSource = imagesArray[nextIndex];
	          fadeSwap(imgDiv, nextSource);
	          this.current_image_index[categoryName] = nextIndex;
	        };

	        // start interval for this category (keyed by categoryName)
	        change_image_id(categoryName, change_image);
	      }
	    });

	    // event listeners for manual navigation
	    const back_btn = document.getElementById(`${article.id}_div_backward`);
	    const forward_btn = document.getElementById(`${article.id}_div_forward`);

	    const event_listener = (event, direction) => {
	      const imgDiv = document.getElementById(`${article.id}_img_div`);
	      const visibleImg = imgDiv && imgDiv.querySelector(".estates-main-section1-article1-div2-div1-img.show");
	      const imgElement = visibleImg || (imgDiv && imgDiv.children[0]);
	      if (!imgElement) return;

	      const imgCatObj = this.estate_element_images.find(ic => Object.keys(ic)[0] === article.id);
	      if (!imgCatObj) return;

	      const imagesArray = Object.values(imgCatObj)[0];
	      const len = imagesArray.length;
	      if (!len) return;

	      // find current index
	      let currentIndex = imagesArray.findIndex(img => img.id === imgElement.id);
	      if (currentIndex === -1) currentIndex = imagesArray.findIndex(img => img.src === imgElement.src);
	      if (currentIndex === -1) return;

	      // compute new index with correct wrap
	      const newIndex = direction === "back"
	        ? (currentIndex - 1 + len) % len
	        : (currentIndex + 1) % len;

	      // swap with fade
	      fadeSwap(imgDiv, imagesArray[newIndex]);

	      // update index tracker (keyed by category/article id)
	      this.current_image_index[article.id] = newIndex;

	      // stop/clear the auto-interval for this article (optional)
	      if (this.slideshowIntervals && this.slideshowIntervals[article.id]) {
	        clearInterval(this.slideshowIntervals[article.id]);
	        delete this.slideshowIntervals[article.id];
	      }
	    };

	    if (back_btn) back_btn.addEventListener("click", (e) => event_listener(e, "back"));
	    if (forward_btn) forward_btn.addEventListener("click", (e) => event_listener(e, "forward"));
	  });
	};

}