import ScaleBlock from "./ScaleBlock"


export default function AudioTestBlock({ question, audioPath, audioIndex, questionIndex, selectedOptions, handleOptionClick }){
    const isReference = typeof(audioIndex) === 'string' && audioIndex.includes('reference')
    const isAnchor = typeof(audioIndex) === 'string' && audioIndex.includes('anchor')
    let isEvaluated = true
    if (isReference && !question.referenceEvaluated){
        isEvaluated = false
    }
    if (isAnchor && !question.anchorEvaluated){
        isEvaluated = false
    }

    const showScale = !(isReference || isAnchor) || isEvaluated
    // Simple check: if audioPath looks like a URL or file path, treat as audio, else as text
    const isAudio = typeof audioPath === 'string' && (audioPath.endsWith('.mp3') || audioPath.endsWith('.wav') || audioPath.endsWith('.ogg') || audioPath.endsWith('.aac'))

    return (
        <div className='audio-block'>
            <h2 className='ui-prompt'>{question.prompts[audioIndex]}</h2>
            <div className='audio-row' key={`div_${audioIndex}`}>
                {isAudio ? (
                    <audio controls src={audioPath} key={audioIndex} className="audio-player"/>
                ) : (
                    <div className="text-signal">{audioPath}</div>
                )}
                {showScale &&
                    <ScaleBlock
                        key={audioIndex + '_scale_block_'}
                        question={question}
                        handleOptionSelect={handleOptionClick}
                        audioIndex={audioIndex}
                        questionIndex={questionIndex}
                        selectedOptions={selectedOptions}
                    />
                }
            </div>
        </div>
    )
}