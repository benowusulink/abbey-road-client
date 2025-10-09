export class NewsModel {

    constructor(){

    this.state = {
      news :[],
      news_loading: false,
      news_categories : [],
      news_categories_loading: false
    }

    this.listeners = [];

    }

  setState = (newState) =>{ 

      this.state = {...this.state,...newState};

      this.notifyListeners();

      console.log(this.state);

      return this.state;
  }

  getState = (stateName) => {

    if (this.state[stateName]) {

      return this.state[stateName];

    } 
    else{

      console.log("no state exists");
    }
  };

  registerListener = (listener) => {

    this.listeners.push(listener);

    listener(this.state);
  }

  notifyListeners = () => {

    this.listeners.forEach((listener)=>{

      listener(this.state);
    })
  }

  fetch_news = () =>{

    // change state
    this.setState({
      news : [],
      news_loading: true,
      news_categories_loading: true
    })

    if (process.env.NODE_ENV === "production") {
    return fetch("https://abbey-road-api.onrender.com/api/news_page/fetch_news")
    .then((res)=>{
      return res.json()
    })
    .then((res)=>{

      if(res.success && res.data){

        this.setState({
          news : res.data,
          news_loading: false,
        })

        return this.fetch_news_categories()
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
          news : [],
          news_loading: false,
        })
         return this.fetch_news_categories()
        .then((res)=>{
          console.log(res)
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
        news: [],
        news_loading: false
      })
      return Promise.resolve(false)
    })
    }
    else{
    return fetch("http://localhost:3001/api/news_page/fetch_news")
    .then((res)=>{
      return res.json()
    })
    .then((res)=>{
      console.log(res)
      if(res.success && res.data){

        this.setState({
          news : res.data,
          news_loading: false,
        })

        return this.fetch_news_categories()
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
        console.log("139")
         this.setState({
          news : [],
          news_loading: false,
        })
         return this.fetch_news_categories()
        .then((res)=>{
          console.log(res)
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
      console.log(err)
      this.setState({
        news: [],
        news_loading: false
      })
      return Promise.resolve(false)
    })
    }

  }

  fetch_news_categories = () => {
 console.log("160")
    // if there events in array
    if(this.getState("news").length > 0){

      // adding default properties to event_categories variable
       let news_categories = [
        "Updates",
        "Community",
        "Services"
        ]

      // caching event_categories array = [];
      let new_news_categories = [];

      // loop through events array and cache unique event_type property into 
      // new_event_categories
      this.getState("news").forEach((news)=>{

          // formatting event_type string to be capitalized
          let news_name_trim = news.news_category.trim();
          let news_name_capitalized = 
          news_name_trim.charAt(0).toUpperCase() + news_name_trim.slice(1).toLowerCase();


          if (!new_news_categories.includes(news_name_capitalized)) {
            new_news_categories.push(news_name_capitalized);
          }
      })



      // loop through unique new_event_categories variable and add unique values
      // to default event_categories if the value doesnt already exist
      new_news_categories.forEach((news_name) => {

        if (!news_categories.includes(news_name)) {
          news_categories.push(news_name);
        }

      });

      console.log(news_categories)

     // set new event_categories state and turn off loading 
      this.setState({
        news_categories_loading: false,
        news_categories : news_categories
      })

      return Promise.resolve({
        success:true
        })
    }

    // if there are no events in array 
    else{
      // turn off loading state and adding default properties to event_categories
      this.setState({
        news_categories_loading: false,
        news_categories : [
        "Updates",
        "Community",
        "Services"
        ]
      })

      return Promise.resolve({
        success:true
      })

    }
  }

  filter_news_categories = (category_name) => {

    switch(category_name){

      case "Latest News":

        const latestNews = [...this.getState("news")].sort((a,b)=>{

        const today = new Date();

          // convert 'dd-mm-yyyy' → Date
          const [dayA, monthA, yearA] = a.news_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.news_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          // absolute difference from today
          const diffA = Math.abs(dateA - today);
          const diffB = Math.abs(dateB - today);

          return diffA - diffB; // closer dates come first

        })

        console.log(latestNews)

        this.setState({news: latestNews})
      break;

      case "Oldest News":

        const oldestNews = [...this.getState("news")].sort((a,b)=>{

        const today = new Date();

          // convert 'dd-mm-yyyy' → Date
          const [dayA, monthA, yearA] = a.news_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.news_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          // absolute difference from today
          const diffA = Math.abs(dateA - today);
          const diffB = Math.abs(dateB - today);

          return diffB - diffA; // closer dates come first

        })

        this.setState({news: oldestNews})
      break;
      default:
        
        const today = new Date(); // not strictly needed, but kept for context

        const newFilteredArray = [...this.getState("news")].sort((a, b) => {
          // 1️⃣ Bring primaryType to the top
          if (a.news_category === category_name && b.news_category !== category_name) return -1;
          if (b.news_category === category_name && a.news_category !== category_name) return 1;

          // 2️⃣ If same type (or neither is primaryType), sort by latest date
          const [dayA, monthA, yearA] = a.news_date.split("-").map(Number);
          const [dayB, monthB, yearB] = b.news_date.split("-").map(Number);

          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);

          return dateB - dateA; // latest dates first
        });

        this.setState({
          news: newFilteredArray
        })
        break;
    }
  }

}

