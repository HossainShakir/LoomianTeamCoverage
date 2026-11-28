import React, { useState, useRef, useEffect } from 'react';
import { loomianList } from './gameData';
import LoomianHoverCard from './LoomianHoverCard';
import '../App.css';

const LoomianDropdown = ({ selectedLoomian, onSelectLoomian }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null); 

    const filteredLoomians = loomianList.filter(loomian =>
        loomian.stats && loomian.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleLoomianSelect = (loomianName) => {
        if (onSelectLoomian) {
            onSelectLoomian(loomianName);
        }
        setIsDropdownOpen(false);
        setSearchQuery(''); 
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="loomian-dropdown" ref={dropdownRef}>
            <div className="dropdown-header" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                {selectedLoomian ? selectedLoomian : '--Select Loomian--'}
            </div>

            {isDropdownOpen && (
                <div className="dropdown-menu">
                    <input
                        type="text"
                        placeholder="Search Loomians..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="dropdown-search"
                    />
                    <div className="dropdown-options">
                        {filteredLoomians.length > 0 ? (
                            filteredLoomians.map((loomian) => (
                                <LoomianHoverCard
                                    key={loomian.name}
                                    name={loomian.name}
                                    className="dropdown-option"
                                    onClick={() => handleLoomianSelect(loomian.name)}
                                >
                                    {loomian.name}
                                </LoomianHoverCard>
                            ))
                        ) : (
                            <div className="dropdown-no-options">No Loomians found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LoomianDropdown;
