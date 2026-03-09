import { PenSquareIcon, Trash2Icon } from "lucide-react"
import { Link } from "react-router"
import { formatDate } from "../libs/utils"
import api from "../libs/axios"
import toast from "react-hot-toast"

const NoteCard = ({note, setNotes}) => {

    const handleDelete = async (e,id) => {
        e.preventDefault();//this is jus to get rid of the navigation behaviour since the whole note card component is a link and when you tap it it navigates 
        if (!window.confirm("Are you sure you want to delete this note?")) return;
        try{
           await api.delete(`/notes/${id}`)
           setNotes((prev)=> prev.filter(note => note._id !== id))//this wil basically help get rid of the deleted one from the array and the ui will be updated immediately 
           toast.success("Note deleted successfully!")     
        }catch(error){
            console.log("Error in the handleDelete", error)
            toast.error("failed to delete note")
        }
    }

  return (
    <Link to={`/note/${note._id}`}
    className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 borsder-solid border-blue-500">
        <div className="card-body">
            <h3>{note.title}</h3>
            <p className="text-base-content/70 line-clamp-3">{note.content}</p>
            <div className="card-actions justify-between items-center mt-4">
                <span className="text-sm text-base-content/60">{formatDate(new Date(note.createdAt))}</span>
                <div className="flex items-center gap-1">
                    <PenSquareIcon className="size-4"/>
                    <button className="btn btn-ghost btn-xs test-error" onClick={(e) => handleDelete(e, note._id)}>
                        <Trash2Icon className="size-4"/>
                    </button>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default NoteCard