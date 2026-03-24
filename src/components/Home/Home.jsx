import { useState } from 'react';
import Header from '../Header/Header';
import CharacterList from '../CharacterList/CharacterList'

function Home() {

    return (
        <div className="App">
            <Header
                title="CRUD"
            />
            <CharacterList/>
        </div>
    )
}

export default Home
