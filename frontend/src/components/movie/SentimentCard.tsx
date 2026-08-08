import type {
    SentimentCardProps,
} from "../../types/sentiment";


const SentimentCard = ({
    sentiment,
}: SentimentCardProps) => {


    const {
        positive_percentage,
        neutral_percentage,
        negative_percentage,
        overall_summary,
    } = sentiment;


    return (

        <div
            className="
                mt-8
                rounded-2xl
                border
                border-slate-700
                bg-slate-900
                p-6
                shadow-xl
            "
        >


            {/* Header */}

            <h2
                className="
                    mb-6
                    text-2xl
                    font-bold
                    text-white
                "
            >
                AI Sentiment Analysis
            </h2>




            {/* Percentage Cards */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-5
                    md:grid-cols-3
                "
            >


                {/* Positive */}

                <div
                    className="
                        rounded-xl
                        border
                        border-green-500/20
                        bg-green-500/10
                        p-5
                        text-center
                    "
                >

                    <p className="text-slate-300">
                        Positive
                    </p>


                    <p
                        className="
                            mt-2
                            text-4xl
                            font-bold
                            text-green-400
                        "
                    >
                        {positive_percentage}%
                    </p>

                </div>





                {/* Neutral */}

                <div
                    className="
                        rounded-xl
                        border
                        border-yellow-500/20
                        bg-yellow-500/10
                        p-5
                        text-center
                    "
                >

                    <p className="text-slate-300">
                        Neutral
                    </p>


                    <p
                        className="
                            mt-2
                            text-4xl
                            font-bold
                            text-yellow-400
                        "
                    >
                        {neutral_percentage}%
                    </p>

                </div>





                {/* Negative */}

                <div
                    className="
                        rounded-xl
                        border
                        border-red-500/20
                        bg-red-500/10
                        p-5
                        text-center
                    "
                >

                    <p className="text-slate-300">
                        Negative
                    </p>


                    <p
                        className="
                            mt-2
                            text-4xl
                            font-bold
                            text-red-400
                        "
                    >
                        {negative_percentage}%
                    </p>

                </div>


            </div>





            {/* Progress Bars */}

            <div className="mt-8 space-y-5">


                {/* Positive */}

                <div>

                    <div
                        className="
                            mb-2
                            flex
                            justify-between
                            text-sm
                            text-slate-300
                        "
                    >
                        <span>
                            Positive
                        </span>

                        <span>
                            {positive_percentage}%
                        </span>

                    </div>


                    <div
                        className="
                            h-3
                            rounded-full
                            bg-slate-700
                        "
                    >

                        <div
                            className="
                                h-3
                                rounded-full
                                bg-green-500
                                transition-all
                                duration-700
                            "
                            style={{
                                width:
                                `${positive_percentage}%`
                            }}
                        />

                    </div>


                </div>





                {/* Neutral */}

                <div>

                    <div
                        className="
                            mb-2
                            flex
                            justify-between
                            text-sm
                            text-slate-300
                        "
                    >

                        <span>
                            Neutral
                        </span>

                        <span>
                            {neutral_percentage}%
                        </span>

                    </div>


                    <div
                        className="
                            h-3
                            rounded-full
                            bg-slate-700
                        "
                    >

                        <div
                            className="
                                h-3
                                rounded-full
                                bg-yellow-400
                                transition-all
                                duration-700
                            "
                            style={{
                                width:
                                `${neutral_percentage}%`
                            }}
                        />

                    </div>


                </div>





                {/* Negative */}

                <div>

                    <div
                        className="
                            mb-2
                            flex
                            justify-between
                            text-sm
                            text-slate-300
                        "
                    >

                        <span>
                            Negative
                        </span>

                        <span>
                            {negative_percentage}%
                        </span>

                    </div>


                    <div
                        className="
                            h-3
                            rounded-full
                            bg-slate-700
                        "
                    >

                        <div
                            className="
                                h-3
                                rounded-full
                                bg-red-500
                                transition-all
                                duration-700
                            "
                            style={{
                                width:
                                `${negative_percentage}%`
                            }}
                        />

                    </div>


                </div>


            </div>






            {/* Summary */}

            <div
                className="
                    mt-8
                    rounded-xl
                    border
                    border-slate-700
                    bg-slate-800/60
                    p-5
                "
            >

                <h3
                    className="
                        mb-3
                        text-lg
                        font-semibold
                        text-white
                    "
                >
                    Audience Summary
                </h3>


                <p
                    className="
                        leading-7
                        text-slate-300
                    "
                >
                    {overall_summary}
                </p>


            </div>


        </div>

    );
};


export default SentimentCard;