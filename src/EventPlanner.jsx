
import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling
import Description from "./Description";
import Eventcategories from './Eventcategories'
import Testimonial from './Testimonial';
import Feature from './Feature';
import Contactus from './contactus';
const EventPlanner=()=>{

    return(
        <>
        
        <div className="event-planner-container">
            <header>
            <h1>
                Welcome to Event Planner 
            </h1>
            </header>
            <Description></Description>
            <Eventcategories></Eventcategories>
            <Feature></Feature>
            <Testimonial></Testimonial>
            <Contactus></Contactus>
        </div>

         
        

        </>
    )
}
export default EventPlanner;