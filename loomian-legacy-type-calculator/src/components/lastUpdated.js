import React, { useState } from 'react';
import '../App.css'; 

const changelog = `
- Added uhnne fair loomians (icons to be added)
- Added route 9 loomian icons
- UI update
- LC and NFE combined to Not Fully Evolved
- Filled in most missing data
- Fixed multiple visual bugs
- Fixed issues with type-affecting abilities
`;

const LastUpdated = () => {
    const [showChangelog, setShowChangelog] = useState(false);

    const handleOverlayClick = () => {
        setShowChangelog(true);
    };

    const handleCloseClick = () => {
        setShowChangelog(false);
    };

    return (
        <div>
            <div id="last-updated-overlay" onClick={handleOverlayClick}>
                Last Updated: 2026-11-28
            </div>
            {showChangelog && (
                <div className="changelog-overlay">
                    <div className="changelog-content">
                        <h2>Changelog</h2>
                        <pre>{changelog}</pre>
                        <button onClick={handleCloseClick}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LastUpdated;
