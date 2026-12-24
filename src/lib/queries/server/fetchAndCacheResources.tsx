"use client"

async function fetchAndCacheResources(url: string){
    const cache = await caches.open('resource-cache-v1');
    let response = await cache.match(url);

    if (response) {
        console.log("resource in cache");
        return response.blob();
    }

    try {
        console.log("fetching resource");
        response = await fetch(process.env.NEXT_PUBLIC_SUPABASE_PRESENTATION_RESOURCES_URL + url);

        if (!response.ok) {
            console.log(response)
            throw new Error(`Network repsonse was not ok `)
        }

        await cache.put(url, response.clone());

        return response.blob()
    } catch (error) {
        console.error("Failed to fetch or cache image", error);
    }
}

export default fetchAndCacheResources;