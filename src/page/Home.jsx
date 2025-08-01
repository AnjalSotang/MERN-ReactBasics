import { Link } from 'react-router-dom'
import './Home.css'
import React from 'react'

const Home = () => {
    return (
        //The reason we cannot use className here is because it is a reserved keyword in JavaScript.
        //Used in OOP
        // HMR (Hot Module Replacement) is a feature that allows modules to be updated at runtime without a full reload.
        // Its not in SSR   
        <>
            <nav>
                <div className="logo">MyWebsite</div>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>

            <div className="content">
                <h1>Welcome to My Website 😄</h1>
                <p>This is the something in between part! You can replace this with any content, image, or even a cool hero section.</p>
                <button className="btn">Explore</button>
            </div>
        </>
    )
}

export default Home
