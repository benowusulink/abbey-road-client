import {Login_model} from '../model/model.js';
import {Login_view} from '../view/view.js';

export class Login_controller {

	constructor(){

		this.view = new Login_view();
		this.model = new Login_model();

		this.view.click_submit_form(
			this.model.login_admin
		)

		this.model.registerListener((state)=>{this.view.render_submit_Form(state)});
	}
}