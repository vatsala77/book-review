import React, { useState } from 'react';
import Header from '../../components/header/Header';
import Explorebooks from '../../components/explorebooks/Explorebooks';
import BookDisplay from '../../components/book display/BookDisplay';
import AIRecommender from '../../components/recommender/AIRecommender';

const Home = () => {
  const [genre, setgenre] = useState("All");

  return (
    <div>
      <Header />
      <Explorebooks genre={genre} setgenre={setgenre} />
      <BookDisplay genre={genre} />
      <AIRecommender />
    </div>
  );
};

export default Home;
