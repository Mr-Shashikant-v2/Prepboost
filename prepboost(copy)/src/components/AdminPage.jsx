import { uploadQuestions } from "../uploadQuestions";
import questions from "./questions.json"

function AdminPage() {
    const handleUpload = () => {
        uploadQuestions("ICT3", questions);
    };

    return (
        <div className="p-4">
            <button
                onClick={handleUpload}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
                Upload Questions
            </button>
        </div>
    );
}

export default AdminPage;
