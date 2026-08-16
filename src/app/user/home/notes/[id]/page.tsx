import NoteEditor from "@/components/custom/general/NoteEditor"



export default async function NotePage ({params}:{params: Promise<{ id: string }>}) {

    const {id} = await params;
    return (
        <div className="h-screen p-5">
            <NoteEditor noteId={id}  className="h-5/6" editorClassName="h-full"/>
        </div>
    )
}