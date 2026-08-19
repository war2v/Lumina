// components/presentations/SlideThumbnail.tsx

import {useDraggable} from '@dnd-kit/react';
import React, { FC, memo } from 'react';
import { Resource } from '@/app/types'; // Assuming Resource is your slide/asset type
import Image from 'next/image';


interface SlideThumbnailProps {
    resource: Resource;
    index: number;
    isActive: boolean;
    getAssetUrl: (path: string) => string;
    onClick: (index: number) => void;
    ref:  (element: Element | null) => void;
}


const SlideThumbnail: FC<SlideThumbnailProps> = ({ resource, index, isActive, getAssetUrl, onClick, ref }) => {
    

    const assetUrl = getAssetUrl(resource.file_path);


    return (
        <div 
            className={`cursor-pointer transition-all duration-200 p-2 rounded-lg w-full overflow-scroll
                       ${isActive ? 'border-4 border-blue-500  shadow-xl bg-blue-50' : 'border-2 border-gray-300 hover:border-blue-400'}`}
            
            ref={ref}
        >
            <div >
                
                <Image alt="" src={assetUrl} className='w-full' width={100} height={25}/>
            </div>
        </div>
    );
};

export default memo(SlideThumbnail);