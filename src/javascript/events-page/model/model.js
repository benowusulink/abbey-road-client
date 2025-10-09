export class EventsModel {

	constructor(){

		this.state = {
      events :[],
      events_loading: false,
      event_categories : [],
      event_categories_loading: false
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

  fetch_events = () =>{

    // change state
    this.setState({
      events : [],
      events_loading: true,
      event_categories_loading: true
    })

    if (process.env.NODE_ENV === "production") {
    return fetch("https://abbey-road-api.onrender.com/api/event_page/fetch_events")
    .then((res)=>{
      return res.json()
    })
    .then((res)=>{
      if(res.success && res.data){

        this.setState({
          events : res.data,
          events_loading: false,
        })

        return this.fetch_event_categories()
        .then((res)=>{
          if(res.success){
            return Promise.resolve(res)
          }
          else{
           return Promise.reject(false)
          }
        })
        .catch((err)=>{
          console.log(err);
          return Promise.reject(false)
        })
      }
      else{
         this.setState({
          events : [],
         events_loading: false,
        })

        return this.fetch_event_categories()
        .then((res)=>{
          if(res.success){
            return Promise.resolve(res)
          }
          else{
           return Promise.reject(false)
          }
        })
        .catch((err)=>{
          console.log(err);
          return Promise.reject(false)
        })
      }
    })
    .catch((err)=>{
      this.setState({
        events : [],
        events_loading: false
      })
      return Promise.resolve(false)
    })
    }
    else{
    return fetch("http://localhost:3001/api/event_page/fetch_events")
    .then((res)=>{
      return res.json()
    })
    .then((res)=>{
      if(res.success && res.data){

        this.setState({
          events : res.data,
          events_loading: false,
        })

        return this.fetch_event_categories()
        .then((res)=>{
          if(res.success){
            return Promise.resolve(res)
          }
          else{
           return Promise.reject(false)
          }
        })
        .catch((err)=>{
          console.log(err);
          return Promise.reject(false)
        })
      }
      else{
         this.setState({
          events : [],
         events_loading: false,
        })
        return this.fetch_event_categories()
        .then((res)=>{
          if(res.success){
            return Promise.resolve(res)
          }
          else{
           return Promise.reject(false)
          }
        })
        .catch((err)=>{
          console.log(err);
          return Promise.reject(false)
        })

      }
    })
    .catch((err)=>{
      this.setState({
        events : [],
        events_loading: false
      })
      return Promise.resolve(false)
    })
    }

  }

  fetch_event_categories = () => {

    // if there events in array
    if(this.getState("events").length > 0){

      // adding default properties to event_categories variable
       let event_categories = [
        "Meetings",
        "Fundrasing",
        "Community Outings"
        ]

      // caching event_categories array = [];
      let new_event_categories = [];

      // loop through events array and cache unique event_type property into 
      // new_event_categories
      this.getState("events").forEach((event)=>{

          // formatting event_type string to be capitalized
          let event_name_trim = event.event_type.trim();
          let event_name_capitalized = 
          event_name_trim.charAt(0).toUpperCase() + event_name_trim.slice(1).toLowerCase();


          if (!new_event_categories.includes(event_name_capitalized)) {
            new_event_categories.push(event_name_capitalized);
          }
      })

      // loop through unique new_event_categories variable and add unique values
      // to default event_categories if the value doesnt already exist
      new_event_categories.forEach((event_name) => {

        if (!event_categories.includes(event_name)) {
          event_categories.push(event_name);
        }

      });

     // set new event_categories state and turn off loading 
      this.setState({
        event_categories_loading: false,
        event_categories : event_categories
      })

      return Promise.resolve({
        success:true
        })
    }

    // if there are no events in array 
    else{
      // turn off loading state and adding default properties to event_categories
      this.setState({
        event_categories_loading: false,
        event_categories : [
        "Meetings",
        "Fundrasing",
        "Community Outings"
        ]
      })

      return Promise.resolve({
        success:true
      })

    }
  }

  filter_event_categories = (category_name) => {

    switch(category_name){

      case "Latest Events":

        const latestEvents = [...this.getState("events")].sort((a,b)=>{

        const today = new Date();

          // convert 'dd-mm-yyyy' → Date
          const [dayA, monthA, yearA] = a.event_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.event_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          // absolute difference from today
          const diffA = Math.abs(dateA - today);
          const diffB = Math.abs(dateB - today);

          return diffB - diffA; // closer dates come first

        })

        this.setState({events: latestEvents})
      break;

      case "Oldest Events":

        const oldestEvents = [...this.getState("events")].sort((a,b)=>{

        const today = new Date();

          // convert 'dd-mm-yyyy' → Date
          const [dayA, monthA, yearA] = a.event_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.event_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          // absolute difference from today
          const diffA = Math.abs(dateA - today);
          const diffB = Math.abs(dateB - today);

          return diffA - diffB; // closer dates come first

        })

        this.setState({events: oldestEvents})
      break;
      default:
        
        const today = new Date(); // not strictly needed, but kept for context

        const newFilteredArray = [...this.getState("events")].sort((a, b) => {
          // 1️⃣ Bring primaryType to the top
          if (a.event_type === category_name && b.event_type !== category_name) return -1;
          if (b.event_type === category_name && a.event_type !== category_name) return 1;

          // 2️⃣ If same type (or neither is primaryType), sort by latest date
          const [dayA, monthA, yearA] = a.event_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.event_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          return dateB - dateA; // latest dates first
        });

        this.setState({
          events: newFilteredArray
        })
        break;
    }
  }

}




