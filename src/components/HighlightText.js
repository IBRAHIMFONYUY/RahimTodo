import { memo } from 'react';

const HighlightText = memo(({ text, searchTerm }) => {
    if (!searchTerm) return text;
    
    const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
    return parts.map((part, index) => 
        part.toLowerCase() === searchTerm.toLowerCase() ? 
            <span key={index} className="search-highlight">{part}</span> : part
    );
});

export default HighlightText;