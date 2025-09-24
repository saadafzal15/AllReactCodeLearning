import React from "react";
import './EventPlanner.css'

const Testimonial=()=>{
    return(
        <>
        
            <section className="testimonials">
        {/* Section heading */}
        <h2>Testimonials</h2>
        {/* Individual testimonial block */}
        <div className="testimonial">
            <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
            <p className="author">- Emily Johnson</p>
        </div>
        {/* Another testimonial block */}
        <div className="testimonial">
            <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
            <p className="author">- John Smith</p>
        </div>
    </section>
        
        </>
    )
}

export default Testimonial;