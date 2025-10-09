export class Login_view{

	constructor(){

	}

	click_submit_form = (modelFunction) => {

		const form = 
		document.getElementById("login-main-form");

		const input = 
		document.getElementById("login-password");

		form.addEventListener("submit", (event)=>{

			event.preventDefault();

			modelFunction(input.value)

			input.value = ""
		})
	}

	render_submit_Form = (state) => {

		if(state.loading){

			const mainDiv = 
			document.getElementById("login-main-form-div1");

			const loadingDiv = 
			document.getElementById("login-page-loading");

			const errorDiv = 
			document.getElementById("login-main-p1");

			mainDiv.style.display = 'block';

			loadingDiv.style.display = 'block';

			errorDiv.style.display = 'none';

		}

		else{

			if(state.loggedIn){

					window.location.href = "./admin.html"
			}

			else{

				if(state.failed_login){
					const mainDiv = 
					document.getElementById("login-main-form-div1");

					const errorDiv = 
					document.getElementById("login-main-p1");

					const loadingDiv = 
					document.getElementById("login-page-loading");

					mainDiv.style.display = 'block';

					errorDiv.style.display = 'flex';

					loadingDiv.style.display = 'none';
				}

			}
		}

	}
}