import CircularProgressBar from "./CircularProgressBar";

function ResultPage(props) {

    const exceptCorrectQs = props.incorrectQs.concat(props.skippedQs);
    const topicReviseArr = exceptCorrectQs.map(item => (props.quizData[item]["topic"]));
    const uniqueTopicReviseArr = [... new Set(topicReviseArr)];

    const showTab = (activeTab) => {
        const tabs = ["correct", "incorrect", "skipped"];

        tabs.forEach((tab) => {
            const isActive = tab === activeTab;

            // Toggle content visibility
            document.getElementById(`${tab}-tab`).classList.toggle("hidden", !isActive);

            const head = document.getElementById(`${tab}-tab-head`);

            if (isActive) {
                // Apply gradient for active tab
                head.classList.add("bg-gradient-to-br", "from-gray-200", "to-gray-100", "text-black", "shadow-inner");
                head.classList.remove("bg-[#1e1e1e]", "text-white", "border", "border-gray-600", "hover:bg-[#2a2a2a]");
            } else {
                // Apply dark solid for inactive tabs
                head.classList.remove("bg-gradient-to-br", "from-gray-200", "to-gray-100", "text-black", "shadow-inner");
                head.classList.add("bg-[#1e1e1e]", "text-white", "border", "border-gray-600", "hover:bg-[#2a2a2a]");
            }
        });
    };


    return (
        <section id="result-page" className="w-full h-full flex justify-center overflow-x-hidden">
            <div className="w-screen max-w-2xl h-screen flex flex-col items-center p-5 gap-2 text-left">
                <h1 className="w-full font-bold text-center text-3xl">Analyse Quiz</h1>
                <p className="mb-5 italic text-white/50">Analyse your performace with the result</p>
                <h2 className="w-full font-semibold text-xl">Overview</h2>
                <div className="w-full flex justify-around items-center">
                    <div className="w-[50%]">
                        <CircularProgressBar progress={props.correctQs.length / props.quizData.length * 100} responsiveSize="100%" />
                    </div>
                    <ul className="flex flex-col justify-center gap-3">
                        <li className="flex items-center gap-2"><span className="bg-green-500/10 h-8 w-8 rounded border border-green-500 text-green-500 flex justify-center items-center"><span>{props.correctQs.length}</span></span>Correct Qs</li>
                        <li className="flex items-center gap-2"><span className="bg-red-500/10 h-8 w-8 rounded border border-red-500 text-red-500 flex justify-center items-center"><span>{props.incorrectQs.length}</span></span>Incorrect Qs</li>
                        <li className="flex items-center gap-2"><span className="bg-white/10 h-8 w-8 rounded border border-white text-white flex justify-center items-center"><span>{props.skippedQs.length}</span></span>Skipped Qs</li>
                    </ul>
                </div>
                <h2 className="w-full font-semibold text-xl mt-5">Answer</h2>
                <div className="w-full mt-4 text-white">
                    {/* Tabs */}
                    <ul className="flex gap-2 text-base font-medium">
                        <li
                            id="correct-tab-head"
                            className="bg-gradient-to-br from-gray-200 to-gray-100 text-black cursor-pointer px-4 py-2 rounded-t-md shadow-inner"
                            onClick={() => showTab("correct")}
                        >
                            Correct
                        </li>
                        <li
                            id="incorrect-tab-head"
                            className="bg-[#1e1e1e] text-white border border-gray-600 cursor-pointer px-4 py-2 rounded-t-md hover:bg-[#2a2a2a] transition"
                            onClick={() => showTab("incorrect")}
                        >
                            Incorrect
                        </li>
                        <li
                            id="skipped-tab-head"
                            className="bg-[#1e1e1e] text-white border border-gray-600 cursor-pointer px-4 py-2 rounded-t-md hover:bg-[#2a2a2a] transition"
                            onClick={() => showTab("skipped")}
                        >
                            Skipped
                        </li>
                    </ul>

                    {/* Content Container */}
                    <div className="bg-[#1a1a1a] rounded-b-md rounded-tr-md p-4 border border-gray-700 shadow-md">

                        {/* Correct Tab */}
                        <div className="space-y-4" id="correct-tab">
                            {props.correctQs.map((item) => (
                                <details
                                    key={item}
                                    className="rounded-md bg-gradient-to-b from-[#2a2a2a] to-[#1e1e1e] border border-gray-600 shadow-sm open:shadow-md transition-all duration-300"
                                >
                                    <summary
                                        style={{ listStyle: "none", display: "block" }}
                                        className="cursor-pointer px-4 py-3 font-semibold text-white"
                                    >
                                        {props.quizData[item]["text"]}
                                    </summary>
                                    <div className="px-4 py-3 border-t border-gray-700 text-gray-200">
                                        Correct Answer: {props.quizData[item]["answer"]}
                                    </div>
                                </details>
                            ))}
                        </div>

                        {/* Incorrect Tab */}
                        <div className="space-y-4 hidden" id="incorrect-tab">
                            {props.incorrectQs.map((item) => (
                                <details
                                    key={item}
                                    className="rounded-md bg-gradient-to-b from-[#2a2a2a] to-[#1e1e1e] border border-gray-600 shadow-sm open:shadow-md transition-all duration-300"
                                >
                                    <summary
                                        style={{ listStyle: "none", display: "block" }}
                                        className="cursor-pointer px-4 py-3 font-semibold text-white"
                                    >
                                        {props.quizData[item]["text"]}
                                    </summary>
                                    <div className="px-4 py-3 border-t border-gray-700 text-gray-200">
                                        Correct Answer: {props.quizData[item]["answer"]}
                                    </div>
                                </details>
                            ))}
                        </div>

                        {/* Skipped Tab */}
                        <div className="space-y-4 hidden" id="skipped-tab">
                            {props.skippedQs.map((item) => (
                                <details
                                    key={item}
                                    className="rounded-md bg-gradient-to-b from-[#2a2a2a] to-[#1e1e1e] border border-gray-600 shadow-sm open:shadow-md transition-all duration-300"
                                >
                                    <summary
                                        style={{ listStyle: "none", display: "block" }}
                                        className="cursor-pointer px-4 py-3 font-semibold text-white"
                                    >
                                        {props.quizData[item]["text"]}
                                    </summary>
                                    <div className="px-4 py-3 border-t border-gray-700 text-gray-200">
                                        Correct Answer: {props.quizData[item]["answer"]}
                                    </div>
                                </details>
                            ))}
                        </div>

                    </div>
                </div>
                <h2 className="w-full font-semibold text-xl mt-5">Topics you need to revise</h2>
                <ul className="bg-[#1a1a1a] rounded-md p-4 border border-gray-700 shadow-md w-full">
                    {uniqueTopicReviseArr.length > 0 ? uniqueTopicReviseArr.map((item, i) => <li key={i}>| {item}</li>) : "You're all set"}
                </ul>
                <p className="italic text-sm mt-3 pb-5">Unanswered questions are considered as skipped questions</p>
                <p className="text-sm mt-1 pb-5">Made with ♥ by <a href="https://github.com/Mr-Shashikant" className="hover:underline">Shashikant</a></p>

            </div>
        </section>
    )
}
export default ResultPage;