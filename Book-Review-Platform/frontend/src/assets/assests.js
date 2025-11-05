import book1 from './book1.jpg';
import book2 from './book2.jpg';
import book3 from './book3.jpg';
import book4 from './book4.jpg';
import book5 from './book5.jpg';
import book6 from './book6.jpg';
import book7 from './book7.webp';
import book8 from './book8.jpg';
import book9 from './book9.jpg';
import book10 from './book10.jpg';
import book_logo from './book_logo.jpg';
import profile_icon from './profile_icon.png';
import logout_icon from './logout_icon.png';
import wishlist from './wishlist.jpg';
import linkedin_icon from './linkedin_icon.png';
import facebook_icon from './facebook_icon.png';
import twitter_icon from './twitter_icon.png';
import wish_icon from './wish_icon.png';
import genre1 from './genre1.jpg';
import genre2 from './genre2.jpg';
import genre3 from './genre3.jpg';
import genre4 from './genre4.png';
import genre5 from './genre5.jpg';
import cross_icon from './cross_icon.png';
import add from './add.png'

export const assets = {
    book1,
    book2,
    book3,
    book4,
    book5,
    book6,
    book7,
    book8,
    book9,
    book10,
    book_logo,
    profile_icon,
    logout_icon,
    wishlist,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    wish_icon,
    cross_icon,
    add
}

export const genre_list = [
    {
        genre_name: "Non-Fiction",
        genre_img: genre1
    },
    {
        genre_name: "Board Book",
        genre_img: genre2
    },
    {
        genre_name: "Historical Fiction",
        genre_img: genre3
    },
    {
        genre_name: "Self-Help",
        genre_img: genre4
    },
    {
        genre_name: "Autobiography",
        genre_img: genre5
    }

]

export const book_list = [
    {
        _id: 1,
        name: "The Art of being Alone",
        image: book1,
        author: "Renuka Gavrani",
        genre: "Non-Fiction",
        published_year: 2023,
        description: "This self-help book explores the transformative power of solitude. It encourages readers to embrace alone time as an opportunity for personal growth, self-discovery, and the pursuit of their dreams."
    },
    {
        _id: 2,
        name: "How to break up with your Phone",
        image: book2,
        author: "Catherine Price",
        genre: "Non-Fiction",
        published_year: 2018,
        description: "This evidence-based, user-friendly guide presents a practical 30-day digital detox plan designed to help readers set boundaries with their smartphones and lead a more joyful and fulfilling life. Award-winning health and science journalist Catherine Price delves into how smartphones and apps are designed to be addictive, increasing anxiety and impairing our abilities to focus, think deeply, and form new memories."
    },
    {
        _id: 3,
        name: "Ego is the Enemy",
        image: book3,
        author: "Ryan Holiday",
        genre: "Non-Fiction",
        published_year: 2016,
        description: "This book explores the detrimental effects of ego on personal and professional growth. Drawing from a wide range of historical and contemporary examples, including figures like George Marshall, Jackie Robinson, and Eleanor Roosevelt, the author illustrates how conquering one's ego can lead to success."
    },
    {
        _id: 4,
        name: "Focus on what Matters",
        image: book4,
        author: "Darius Foroux",
        genre: "Non-Fiction",
        published_year: 2023,
        description: "This book is a collection of 70 letters and essays that explore various aspects of life, including happiness, wealth, health, and relationships. Inspired by the Stoic philosopher Seneca's works, these writings serve as reminders to concentrate on the essential elements in our chaotic lives. The author shares practical advice and thought exercises to help readers become more resilient, live in the present moment, and build discipline."
    },
    {
        _id: 5,
        name: "Good Dad / Bad Dad",
        image: book5,
        author: "David George",
        genre: "Non-Fiction",
        published_year: 2007,
        description: "A heartfelt tale of love, loss, and self-discovery, this book explores the bond between family and the choices that shape our lives. With vivid characters and emotional depth, it keeps readers engaged from start to finish."
    },
    {
        _id: 6,
        name: "Kindness makes us Strong",
        image: book6,
        author: "Sophie Beer",
        genre: "Board Book",
        published_year: 2019,
        description: "Kindness Makes Us Strong is a children's board book by Sophie Beer. This vibrant and joyful book illustrates various acts of kindness through simple text and colorful illustrations, demonstrating how small gestures can build friendship and community."
    },
    {
        _id: 7,
        name: "The Book of Lost Names",
        image: book7,
        author: "Kristin Harmel",
        genre: "Historical Fiction",
        published_year: 2020,
        description: "Set during World War II, this historical novel follows Eva Traube, a young woman who forges documents to save Jewish children from the Nazis. She records their real identities in a secret ledger—the Book of Lost Names—highlighting courage, love, and the enduring power of memory."
    },
    {
        _id: 8,
        name: "The Mindfulness Journal",
        image: book8,
        author: "Corinne Sweet",
        genre: "Self-Help",
        published_year: 2020,
        description: "A practical guide to cultivating mindfulness and self-awareness, this journal offers exercises, prompts, and reflections to help reduce stress, stay present, and foster a sense of calm. Perfect for daily practice, it encourages intentional living and mental clarity."
    },
    {
        _id: 9,
        name: "The 5AM Club",
        image: book9,
        author: "Robin Sharma",
        genre: "Self-Help",
        published_year: 2018,
        description: "A motivational guide that encourages waking up at 5 AM to maximize productivity, focus, and personal growth. Through inspiring stories and practical strategies, it shows how starting the day early can transform your mindset, habits, and life outcomes."
    },
    {
        _id: 10,
        name: "The Story of my Life",
        image: book10,
        author: "Helen Keller",
        genre: "Autobiography",
        published_year: 1903,
        description: "An inspiring autobiography of Helen Keller, who, despite being deaf and blind from a young age, overcame immense challenges with the help of her teacher Anne Sullivan. The book chronicles her journey of learning, communication, and personal triumph, showcasing the resilience of the human spirit."
    }
]