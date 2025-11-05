import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Books.css';

const Books = ({ id, name, author, genre, published_year, description, image }) => {
    const navigate = useNavigate();

    const goToBookDetails = () => {
        navigate(`/book/${id}`);
    };

    return (
        <div className='books' onClick={goToBookDetails} style={{ cursor: 'pointer' }}>
            <div className="books-container">
                <img src={image} alt={name} className='book-img' />
            </div>
            <div className="book-info">
                <p>{name}</p>
                <p>{author}</p>
                <p>{genre}</p>
            </div>
        </div>
    );
}

export default Books;
