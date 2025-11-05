import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assests.js';

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <h2>Book Nest</h2>
                    <p>Subscribe to get new book reviews & recommendations along with tips on FREE books available and tricks to level up your reading skills. </p>
                    <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="Facebook link" />
                        <img src={assets.linkedin_icon} alt="LinkedIn Link" />
                        <img src={assets.twitter_icon} alt="Twitter Link" />
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>Get In Touch</h2>
                    <ul>
                        <li>+1-212-345-6789</li>
                        <li>contact@booknest.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <div className="footer-copyright">
                Copyright 2025 &copy; BookNest.com - All Rights Reserved
            </div>
        </div>
    );
}

export default Footer;
