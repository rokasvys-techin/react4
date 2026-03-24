import { useState } from 'react';
import BasicCharacterCard from '../BasicCharacterCard/BasicCharacterCard'
import data from '../../data/character.js'
import Header from '../Header/Header';

function React2() {
    const characters = [
        { id: 1, name: "Hero", age: 25, job: "Warrior", img:"https://test.com/YZ6X1Zm.png"},
        { id: 2, name: "Mage", age: 70, job: "Wizard", img:"https://test.com/8Q1Z1Zm.png"},
        { id: 3, name: "Robot", age: 5, job: "Helper Bot", img:"https://test.com/1Z1Zm.png"},
        { id: 4, name: "Hero", age: 25, job: "Warrior", img:"https://test.com/YZ6X1Zm.png"},
        { id: 5, name: "Mage", age: 70, job: "Wizard", img:"https://test.com/8Q1Z1Zm.png"},
        { id: 6, name: "Robot", age: 5, job: "Helper Bot", img:"https://test.com/1Z1Zm.png"},
    ];


    return (
        <div className="App">
            <Header
                title="Characters react1"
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
