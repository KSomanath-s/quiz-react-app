import React, { useState } from 'react'
import foodQuizData from "../../src/foodQuizData";

const Quize = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const nextQuestion = currentQuestion + 1;
    const previousQuestion = currentQuestion - 1;

    const questionData = foodQuizData[currentQuestion];

    const isIncreamentDisabled = currentQuestion === foodQuizData.length - 1;
    const isDecrementDisabled = currentQuestion === 0;


    const handleNextQuestion = () => {
        if (currentQuestion < foodQuizData.length - 1) {
            setCurrentQuestion(nextQuestion);
            setSelected(null)
        }
    }

    const handlePreviousQuestion = () => {
        if (currentQuestion >= 1) {
            setCurrentQuestion(previousQuestion);
            setSelected(null)
        }
    }

    const handleSelected = (value) => {
        console.log("Option Selected", value);
        console.log("Correct answer", value === questionData.answer);
        setSelected(value);
    }

    const handleFinish = () => {
        if (selected === questionData.answer) {
            setScore(score + 1)
        }
        setShowResult(true);
    }

    return (
        <>
            <div className='container max-w-lg mx-auto bg-white p-2 rounded'>
                <div>
                    <span className='text-[34px] font-bold'>{currentQuestion + 1}</span>
                    <span className='text-[20px]'>/{foodQuizData.length}</span>
                </div>
                <div className='py-2'>
                    <h2 className='font-medium text-lg'>{questionData?.question}</h2>
                </div>
                {
                    questionData.options.map((option, index) => {
                        return (
                            <>
                                <div
                                    key={index}
                                    onClick={() => handleSelected(index)}
                                    className={`border-2 cursor-pointer 
                                         ${selected === index && index === questionData.answer
                                            ? "bg-green-300 border-green-500"
                                            : selected === index && index !== questionData.answer
                                                ? "bg-red-300 border-red-500"
                                                : "border-gray-200"
                                        }
                                        rounded-xl p-3 py-2 my-2`}
                                >
                                    <p>
                                        {String.fromCharCode(65 + index)}.
                                        <span className='ps-3'>{option}</span>
                                    </p>
                                </div>
                            </>
                        )
                    })
                }

                <div className='flex justify-end gap-2 py-2'>
                    <button
                        className='py-1 px-4 rounded border-2 border-gray-200 disabled:bg-gray-400 disabled:text-white'
                        onClick={handlePreviousQuestion}
                        disabled={isDecrementDisabled}
                    >Previous</button>
                    <button
                        className='py-1 px-4 rounded border-2 border-gray-200'

                    >Skip</button>
                    {
                        currentQuestion === foodQuizData.length - 1 ? (
                            <>
                                <button
                                    className='py-1 px-4 rounded border-2 border-gray-200 '
                                    onClick={handleFinish}

                                >Finish</button>
                            </>
                        ) : (
                            <>
                                <button
                                    className='py-1 px-4 rounded border-2 border-gray-200 disabled:bg-gray-400 disabled:text-white'
                                    onClick={handleNextQuestion}
                                    disabled={selected === null}
                                >Next</button>
                            </>
                        )
                    }

                </div>
            </div>
        </>
    )
}

export default Quize