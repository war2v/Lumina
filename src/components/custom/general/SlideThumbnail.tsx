// components/presentations/SlideThumbnail.tsx

import {useDraggable} from '@dnd-kit/react';
import React, { FC, memo } from 'react';
import { Resource } from '@/app/types'; // Assuming Resource is your slide/asset type


interface SlideThumbnailProps {
    resource: Resource;
    index: number;
    isActive: boolean;
    getAssetUrl: (path: string) => string;
    onClick: (index: number) => void;
}

const thumbnailStyle: React.CSSProperties = {
    // Standard 16:9 aspect ratio container (simulates the slide shape)
    paddingBottom: '56.25%', 
    position: 'relative',
    overflow: 'hidden',
};

const SlideThumbnail: FC<SlideThumbnailProps> = ({ resource, index, isActive, getAssetUrl, onClick }) => {
    
    const {ref} = useDraggable({
        id: 'draggable',
    });

    const assetUrl = getAssetUrl(resource.file_path);

    return (
        <div 
            className={`cursor-pointer transition-all duration-200 p-2 
                       ${isActive ? 'border-4 border-blue-500 rounded-lg shadow-xl bg-blue-50' : 'border-2 border-gray-300 hover:border-blue-400'}`}
            
            ref={ref}
        >
            <div style={thumbnailStyle}>
                <div 
                    onClick={() => {onClick(index);}}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {/* Display the slide index number */}
                    <span className="absolute top-1 left-2 text-xs font-semibold text-gray-700 z-10">
                        {index + 1}
                    </span>
                    
                    {/* Render the scaled asset */}
                    
                </div>
            </div>
        </div>
    );
};

export default memo(SlideThumbnail);