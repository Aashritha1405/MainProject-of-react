import React,{useContext} from "react";
import './FoodDisplay.css'
import {StoreContext} from '../../context/StoreContext'
// import {food_list} from '../../assets/assets'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category ="All"}) => {

    const {food_list=[]} = useContext(StoreContext)
  
    const visibleItems=food_list.filter(
        (item) => category==="All" || category===item.category
    )
    return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {visibleItems.map((item,index) => {
           
                return<FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
            

            

            
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;

