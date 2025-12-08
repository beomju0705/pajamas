import React from 'react'
import WomansCard from '../components/Woman';
import { dummy } from "../movieDummy";

const WomansPage = () => {
    return (
        <div>
            <div className="movies-container">
                {dummy.results.map((item) => (
                    <WomansCard
                        key={item.id}
                        title={item.title}
                        poster_path={item.poster_path}
                        vote_average={item.vote_average}
                    />
                ))}
            </div>
        </div>
    );
};

export default WomansPage;
