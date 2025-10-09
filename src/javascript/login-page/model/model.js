export class Login_model {

	constructor(){
		this.state = {
			password: null,
			loading: false,
			loggedIn: false,
			failed_login: false
		}
		this.listeners = [];
	}

	setState = (newState) =>{ 
      this.state = {...this.state,...newState};
      this.notifyListeners();
      console.log(this.state)
      return this.state
	}

	getState = (stateName) => {
	    if (this.state[stateName]) {
	      return this.state[stateName];
	    } else {
	      console.log("no state exists");
	    }
	};

	registerListener = (listener) => {

	    this.listeners.push(listener)
	    listener(this.state);
	}

	notifyListeners = () => {
	    this.listeners.forEach((listener)=>{
	      listener(this.state)
	    })
	}

	login_admin = (password) => {

		if (process.env.NODE_ENV === "production"){

			this.setState({
				password: password,
				loading: true,
				loggedIn: false,
				failed_login: false
			})

			return fetch("https://abbey-road-api.onrender.com/api/login-page/login_admin",{
				method: "post",
				headers: {
					"Content-Type" : "application/json"
				},
				body: JSON.stringify({
					password: password
				}),
				credentials: 'include'
			})
			.then((res)=>{
				return res.json()
			})
			.then((res)=>{
				if(res.status){

					this.setState({
						password:null,
						loading: false,
						loggedIn: true,
						failed_login: false
					})
				}
				else{
					this.setState({
						password:null,
						loading: false,
						loggedIn: false,
						failed_login: true
					})
				
				}
			})
			.catch((err)=>{

				console.log(err)

				this.setState({
					password: null,
					loading: false,
					loggedIn: false,
					failed_login: true
				})
			})
		}
		else{

			this.setState({
				password: password,
				loading: true,
				loggedIn: false,
				failed_login: false
			})

			return fetch("http://localhost:3001/api/login-page/login_admin",{
				method: "post",
				headers: {
					"Content-Type" : "application/json"
				},
				body: JSON.stringify({
					password: password
				})
			})
			.then((res)=>{
				return res.json()
			})
			.then((res)=>{
				if(res.status){

					this.setState({
						password:null,
						loading: false,
						loggedIn: true,
						failed_login: false
					})
				}
				else{
					this.setState({
						password:null,
						loading: false,
						loggedIn: false,
						failed_login: true
					})
				
				}
			})
			.catch((err)=>{

				console.log(err)

				this.setState({
					password: null,
					loading: false,
					loggedIn: false,
					failed_login: true
				})
			})

		}
	}
}