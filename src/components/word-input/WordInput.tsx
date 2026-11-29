import { useState } from 'react'
import { wordSchema } from '../../forms/word.schema'

interface WordInputProps {
    onSubmitWord: (word: string) => Promise<void>;
    canSubmit: boolean;
}

const WordInput = ({ onSubmitWord, canSubmit } : WordInputProps) => {
    const [wordInput, setWordInput] = useState<string>('');
    const [schemaError, setSchemaError] = useState<string>('');

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!canSubmit) return;

        const result = wordSchema.safeParse({ word: wordInput });

        if (!result.success) {
            setSchemaError('La palabra ingresada no está bien formada.');
            return;
        }

        setSchemaError('');
        await onSubmitWord(result.data.word); //revisar si result.data.word contiene la response que busco
        setWordInput('');
    }



    return (
    <form onSubmit={handleSubmit} className="word-form">
        <div className="word-input">
            <input
                type="text"
                placeholder="Escribí una palabra"
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
            />
            {schemaError && <span className="word-error-text">{schemaError}</span>}
        </div>

        {/*Este capaz lo podría cambiar por uno de los del tp2 que ya hicimos*/}
        <button type="submit">
            Enviar
        </button>
    </form>
    )
}

export default WordInput