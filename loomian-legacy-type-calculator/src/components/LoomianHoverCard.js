import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getLoomian } from './gameData';
import TypeBadge from '../typeBadge';

const STATS = [
    ['hp', 'HP'],
    ['energy', 'Energy'],
    ['attack', 'M. Atk'],
    ['defense', 'M. Def'],
    ['rattack', 'R. Atk'],
    ['rdefense', 'R. Def'],
    ['speed', 'Speed'],
];
const BAR_MAX = 150;
const CARD_WIDTH = 240;

// Looks up a Loomian by name, falling back to the base name for "Name (Ability)" coverage rows.
function findLoomian(name) {
    return getLoomian(name) || getLoomian(name.replace(/ \([^)]*\)$/, ''));
}

function statColor(value) {
    if (value >= 110) return '#2f9e5b';
    if (value >= 85) return '#74b816';
    if (value >= 60) return '#f59f00';
    return '#e8590c';
}

function StatCard({ loomian, label, position }) {
    const total = STATS.reduce((sum, [key]) => sum + (loomian.stats[key] || 0), 0);
    return createPortal(
        <div className="loomian-hover-card" style={{ left: position.left, top: position.top }} role="tooltip">
            <div className="lhc-head">
                <img src={loomian.icon} alt="" />
                <div>
                    <div className="lhc-name">{label}</div>
                    <div className="lhc-types">
                        {loomian.types.map((t) => (
                            <TypeBadge key={t} type={t} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="lhc-stats">
                {STATS.map(([key, name]) => {
                    const value = loomian.stats[key] || 0;
                    return (
                        <div className="lhc-stat" key={key}>
                            <span className="lhc-stat-name">{name}</span>
                            <span className="lhc-stat-value">{value}</span>
                            <span className="lhc-bar">
                                <span
                                    style={{ width: `${Math.min(100, (value / BAR_MAX) * 100)}%`, background: statColor(value) }}
                                />
                            </span>
                        </div>
                    );
                })}
            </div>
            <div className="lhc-total">Total {total}</div>
            {loomian.abilities.length > 0 && (
                <div className="lhc-abilities">
                    {[...loomian.abilities, ...(loomian.secretAbility ? [loomian.secretAbility] : [])].join(' · ')}
                </div>
            )}
        </div>,
        document.body
    );
}

// Wraps any element; hovering it shows a stat summary card for the named Loomian.
function LoomianHoverCard({ name, children, className, ...rest }) {
    const [position, setPosition] = useState(null);
    const timer = useRef(null);
    const loomian = name ? findLoomian(name) : null;

    const show = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            const left = Math.min(Math.max(8, rect.left + rect.width / 2 - CARD_WIDTH / 2), window.innerWidth - CARD_WIDTH - 8);
            const below = rect.bottom + 8;
            const top = below + 260 > window.innerHeight ? Math.max(8, rect.top - 268) : below;
            setPosition({ left, top });
        }, 120);
    };
    const hide = () => {
        clearTimeout(timer.current);
        setPosition(null);
    };

    return (
        <div className={className} onMouseEnter={show} onMouseLeave={hide} onMouseDown={hide} {...rest}>
            {children}
            {loomian && position && <StatCard loomian={loomian} label={name} position={position} />}
        </div>
    );
}

export default LoomianHoverCard;
