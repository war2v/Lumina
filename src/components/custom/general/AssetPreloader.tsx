"use client"
import { Resource } from "@/app/types";
import { useEffect, useState } from "react";

interface AssetpreloaderProps {
    children: React.ReactNode;
    presentationId: string;
    resources?: Resource[] | null;
}

interface PresentationResource {
    id: number;
    file_path: string; // Supabase Storage Path
}

export const AssetPreloader = ({ children, presentationId, resources }: AssetpreloaderProps) => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined' || !('caches' in window)) {
            setIsLoading(false);
            return;
        }
        
        async function preLoadDynamicAssets() {
            if (!resources) {
                console.log('No Resources to pre-load.')
                setIsLoading(false);
                return
            }

            try {
                const cache = await caches.open('resource-cache-v1');
                console.log(`Starting download of ${resources.length} dynamic assets...`);

                const results = await Promise.allSettled(
                    resources.map(resource => cache.add(process.env.NEXT_PUBLIC_SUPABASE_PRESENTATION_RESOURCES_URL + resource.file_path))
                )

                const failures = results.filter(r => r.status === 'rejected');

                if (failures.length > 0) {
                    console.warn(`Failed to cache ${failures.length} of ${resources.length} assets.`);
                    // The app can still proceed, but offline capability is reduced
                }
                
                console.log("Dynamic assets pre-loading complete.");
                setIsLoading(false);
            } catch (error) {
                console.error("Critical eror during assest pre-loading:", error);
                setError("Error while preparing for offline use.");
                setIsLoading(false);
            }

        }

        preLoadDynamicAssets()
    }, [presentationId]);

    if (error) {
        return (
            <div>error</div>
        )
    }

    if (isLoading) {
        return (
            <div>
                <h1>Loading Presentation Assets...</h1>
                <p>Dowloaidng content for a smooth offline experience</p>
            </div>
        )
    }
    
    return children;
}