import { useState } from 'react';
import CharacterCard from '../CharacterCard/CharacterCard'
import data from '../../data/character.js'
import Header from '../Header/Header';
import BasicCharacterCard from '../BasicCharacterCard/BasicCharacterCard';

function React2() {
    const [characters, setCharacters] = useState(data);

    return (
        <div className="App">
            <Header
                title="Characters, react2"
            />
            <div className = "char_grid">
                {
                    characters.map(char =>
                        <BasicCharacterCard
                            char={char}
                        />
                    )
                    // char_cards.map((obj) => obj.render())
                }
            </div>
        </div>
    )
}

export default React2
