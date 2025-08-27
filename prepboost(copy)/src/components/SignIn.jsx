import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

function SignIn(props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSignIn = async (e) => {
        e.preventDefault();
        setLoading(true)

        const email = username + "@prepboost.in";

        try {
            await signInWithEmailAndPassword(auth, email, password);
            props.onNext()
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }
    
    return (
        <section id="signin-page" className="h-screen w-screen flex justify-center items-center">
            <form onSubmit={handleSignIn} className="p-5 flex flex-col gap-5 border-2 border-white/50 rounded-2xl">
            <h1 className="text-2xl font-bold text-center mb-5">PrepBoost Sign In</h1>
                <input onChange={(e) => {setUsername(e.target.value)}} type="text" name="username" id="username" placeholder="Username" className="border border-white/20 rounded-md p-2" />

                <input onChange={(e) => {setPassword(e.target.value)}} type="password" name="password" id="password" placeholder="Password" className="border border-white/20 rounded-md p-2" />

                {error && <p className="text-red-500 text-xs"> Invalid login credentials </p>}
                <button type="submit" className={`${loading ? "bg-white/70 cursor-not-allowed" : "bg-white cursor-pointer"} text-black rounded-md py-1`} disabled={loading}>{loading ? "Please wait..." : "Sign In"}</button>
                <p className="text-xs text-white/50 italic">This app is limited to admin-approved accounts</p>
            </form>
        </section>
    )
}

export default SignIn;