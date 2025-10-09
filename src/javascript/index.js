

const startApp = () =>{

	if(window.location.pathname === "/" ||
		window.location.pathname === "/abbey-road/" ||
		 window.location.pathname === "/index.html"){
		import("./index-page/controller/controller.js")
		.then((res)=>{
			new res.IndexController()
			console.log("index controller working")
		})
		.catch((error)=>{
			console.log(`index controller not working ${error}`)
		})
	}
	else if (
		window.location.pathname === "/news_and_events" ||
		window.location.pathname === "/news_and_events.html" ||
		window.location.pathname === "/abbey-road/news_and_events.html" 
		){
		import("./news_and_events/controller/controller.js")
		.then((res)=>{
			new res.News_and_events_Controller()
			console.log("News_and_events controller working")
		})
		.catch((error)=>{
			console.log(`News_and_events controller not working ${error}`)
		})
	}
	else if (
		window.location.pathname === "/contact" ||
		window.location.pathname === "/contact.html" ||
		window.location.pathname === "/abbey-road/contact.html" 
		){
		import("./contact-us-page/controller/controller.js")
		.then((res)=>{
			new res.ContactController()
			console.log("Contact controller working")
		})
		.catch((error)=>{
			console.log(`Contact controller not working ${error}`)
		})
	}
	else if (
		window.location.pathname === "/resident-involvement" ||
		window.location.pathname === "/resident-involvement.html" ||
		window.location.pathname === "/abbey-road/resident-involvement.html" 
		){
		import("./resident-involvement/controller/controller.js")
		.then((res)=>{
			new res.RIController()
			console.log("resident-involvement controller working")
		})
		.catch((error)=>{
			console.log(`resident-involvement controller not working ${error}`)
		})
	}
	else if (
		window.location.pathname === "/login" ||
		window.location.pathname === "/login.html" ||
		window.location.pathname === "/abbey-road/login.html" 
		){
		import("./login-page/controller/controller.js")
		.then((res)=>{
			new res.Login_controller()
			console.log("login-page controller working")
		})
		.catch((error)=>{
			console.log(`login-page controller not working ${error}`)
		})
	}
	else if (
		window.location.pathname === "/estates" ||
		window.location.pathname === "/estates.html" ||
		window.location.pathname === "/abbey-road/estates.html" 
		){
		import("./estates-page/controller/controller.js")
		.then((res)=>{
			new res.Estates_controller()
			console.log("estates-page controller working")
		})
		.catch((error)=>{
			console.log(`estates-page controller not working ${error}`)
		})
	}

	else if (
		window.location.pathname === "/services" ||
		window.location.pathname === "/services.html" ||
		window.location.pathname === "/abbey-road/services.html" 
		){
		import("./services/controller/controller.js")
		.then((res)=>{
			new res.Services_controller()
			console.log("services controller working")
		})
		.catch((error)=>{
			console.log(`services controller not working ${error}`)
		})
	}

	else if (
		window.location.pathname === "/governance" ||
		window.location.pathname === "/governance.html" ||
		window.location.pathname === "/abbey-road/governance.html" 
		){
		import("./governance_page/controller/controller.js")
		.then((res)=>{
			new res.Governance_controller()
			console.log("governance controller working")
		})
		.catch((error)=>{
			console.log(`governance controller not working ${error}`)
		})
	}

}

startApp()