import React from 'react';
import ReactDOM from 'react-dom/client';
import TeamTypeCalculator from './components/TeamTypeCalculator';
import TypeCoverageCalculator from './components/TypeCoverageCalculator';
import MovesetSearchCalculator from './components/MovesetSearchCalculator';
import Teambuilder from './components/Teambuilder'; 
import './App.css';
import './theme.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

const navButtons = {
    'team-type-calculator-btn': TeamTypeCalculator,
    'type-coverage-calculator-btn': TypeCoverageCalculator,
    'moveset-search-calculator-btn': MovesetSearchCalculator,
    'teambuilder-btn': Teambuilder,
};

// Renders a calculator and highlights its navbar button.
function renderApp(Component) {
    for (const [id, Page] of Object.entries(navButtons)) {
        document.getElementById(id).classList.toggle('active', Page === Component);
    }
    root.render(<Component />);
}

renderApp(TeamTypeCalculator);

document.getElementById('team-type-calculator-btn').addEventListener('click', () => {
    renderApp(TeamTypeCalculator);
});

document.getElementById('type-coverage-calculator-btn').addEventListener('click', () => {
    renderApp(TypeCoverageCalculator);
});

document.getElementById('moveset-search-calculator-btn').addEventListener('click', () => {
    renderApp(MovesetSearchCalculator);
});

document.getElementById('teambuilder-btn').addEventListener('click', () => {
    renderApp(Teambuilder);
});
