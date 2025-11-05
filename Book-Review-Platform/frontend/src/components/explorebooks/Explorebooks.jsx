import React from 'react'
import './Explorebooks.css';
import { genre_list } from '../../assets/assests.js';

const Explorebooks = ({ genre, setgenre }) => {
    return (
        <div className='explore-books' id='explore-books'>
            <h2>Explore Books</h2>
            <div className="explore-genre-list">
                {
                    genre_list.map((item, idx) => {
                        return (
                            <div onClick={() => setgenre(prev => prev === item.genre_name ? "All" : item.genre_name)} key={idx} className="explore-book-list">
                                <img className={genre === item.genre_name ? "active" : ""} src={item.genre_img} />
                                <p>{item.genre_name}</p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Explorebooks