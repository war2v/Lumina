
export type Resource = {
    id: string;
    created_at?: string;
    file_name: string;
    file_path: string;
    file_type?: string;
    file_size?: string;
    uploaded_by: string;
}

export interface PresentationState {
    currentSlideIndex: number;
    isFullscreen: boolean;
    isNotesViewOpen: boolean;
}

export interface SlideData {
    id: number;
    index: number;
    title: string;
    notes: string; // Presenter notes
    asset_paths: PresentationAsset[]; // Assets associated with this slide
    // Add layout information, text blocks, etc.
}

export interface PresentationAsset {
    id: number;
    file_path: string; // e.g., 'presentations/userX/slide1.webp'
    // Other properties like order, alt text, etc.
}

export type Presentation = {
    id: string;
    created_at?: string;
    title?: string;
    description?: string;
    is_public?: boolean;
    created_by?: string;
    active?: boolean;
    created_by_username?: string;
    current_resource_id?: string;
    invite_code?: string;
    subtitle?: string;
    co_presenter_ids?: JSON;
    organization_id?: string;
    tags?: string;
    start_datetime?: string;
    end_datetime?: string;
    timezone?: string;
    questions_enabled?: boolean;
    languages?: string;
    linked_note_id?: string;
    
}

export type PresentationResourceType = {
    id: string,
    created_at: string,
    presentation_id: string,
    file_name: string,
    file_path: string,
    file_type: string,
    file_size: string | null,
    uploaded_by: string
}

export type Account = {
    id: string;
    created_at: string;
    username: string;
    first_name: string;
    last_name: string;
    role: "attendee" | "presenter";
    updated_at: string;
    profile_image_url: string;
    bio: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface Note{
    id: string;
    created_at: string;
    user_id?: string;
    presentation_id?: string;
    content?: string;
    updated_at?: string;
    presentations?: Presentation;
}


