import logo from './logo.png'
import add_icon from './add_icon.png'
import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import order_icon from './order_icon.png'
import profile_image from './profile_image.png'
import upload_area from './upload_area.png'
import parcel_icon from './parcel_icon.png'
import basket_icon from './basket_icon.png'
import search_icon from './search_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import play_store from './play_store.png'
import app_store from './app_store.png'
import cross_icon from './cross_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'
import food_1 from './food_1.png'
import food_2 from './food_2.png'
import rating_starts from './rating_starts.png'


export const assets ={
    logo,
    add_icon,
    add_icon_white,
    add_icon_green,
    remove_icon_red,
    order_icon,
    facebook_icon,
    twitter_icon,
    play_store,
    app_store,
    cross_icon,
    profile_image,
    upload_area,
    parcel_icon,
    basket_icon,
    search_icon,
    rating_starts,

    
}
export const menu_list =[
    {
        menu_name:"salad",
        menu_image:menu_1,
    },
    {
          menu_name:"Rolls",
        menu_image:menu_2,
    },
    {
          menu_name:"Deserts",
        menu_image:menu_3,
    },
    {
        menu_name:"sandwitches",
        menu_image:menu_4,

    },
    {
        menu_name:"pestry",
        menu_image:menu_5,
    },
    {
        menu_name:"chole",
        menu_image:menu_6,
    },
    {
        menu_name:"french fries",
        menu_image:menu_7,
    },
    {
        menu_name:"egg dishes",
        menu_image:menu_8,
    }



]

export const food_list = [
    {
        _id:1,
        name:"Greek Salad",
        image:food_1,
        price:12.99,
        catagory:"salad",
        description:"A refreshing mix of cucumbers, tomatoes, olives, and feta cheese, dressed with olive oil and oregano."

    },
    {
        _id:2,
        name:"Veg Salad",
        image:food_2,
        price:18,
        catagory:"salad",
        description:"A hearty salad featuring mixed greens, grilled chicken, avocado, cherry tomatoes, and a tangy vinaigrette."

    }
]





export const url = 'http://localhost:4000'