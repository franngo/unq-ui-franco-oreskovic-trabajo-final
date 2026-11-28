import { useState } from 'react'
import { wordSchema } from '../../forms/word.schema'
import type { WordFormValues } from '../../forms/word.schema'

const WordInput = () => {
    const [wordInput, setWordInput] = useState<string>('');
    const [error, setError] = useState<string>('');

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const result = wordSchema.safeParse({ word: wordInput });

        if (!result.success) {
            setError('La palabra ingresada no está bien formada.');
            return;
        }

        setError('');
        try {
            {/*await onSubmitWord(result.data.word);*/}
            setWordInput('');
        } catch(error) {
            //me gustaría más tirar un toast, pero, por ahora, esto:
            setError('Error de conexión con el servidor.');
        }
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
            {error && <span className="word-error-text">{error}</span>}
        </div>

        {/*Este capaz lo podría cambiar por uno de los del tp2 que ya hicimos*/}
        <button type="submit">
            Enviar
        </button>
    </form>
  )
}

export default WordInput