import { useState, useEffect, useRef } from 'react'
import { wordSchema } from '../../forms/word.schema'
import { Button } from '../index.ts'
import './WordInput.css'

interface WordInputProps {
    onSubmitWord: (word: string) => Promise<void>;
    canSubmit: boolean;
    focusSignal: number;
    resetSchemaErrorSignal: number;
}

const WordInput = ({ onSubmitWord, canSubmit, focusSignal, resetSchemaErrorSignal } : WordInputProps) => {
    const [wordInput, setWordInput] = useState<string>('');
    const [schemaError, setSchemaError] = useState<string>('');
    const inputRef = useRef<HTMLInputElement | null>(null);
    const shouldFocusRef = useRef<boolean>(false);

    useEffect(() => {
        if (canSubmit && shouldFocusRef.current) {
            shouldFocusRef.current = false;
            inputRef.current?.focus();
        }
    }, [canSubmit]);

    useEffect(() => {
        if (focusSignal > 0 && canSubmit) {
            inputRef.current?.focus();
        }
    }, [focusSignal, canSubmit]);

    useEffect(() => {
        setSchemaError('');
    }, [resetSchemaErrorSignal])

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!canSubmit) return;

        const result = wordSchema.safeParse({ word: wordInput });

        if (!result.success) {
            setSchemaError('La palabra ingresada no está bien formada.');
            return;
        }

        setSchemaError('');
        shouldFocusRef.current = true;
        await onSubmitWord(result.data.word);
        setWordInput('');
    }

    return (
    <form onSubmit={handleSubmit} className="word-form">
        <div className="word-form__row">
            <div className="word-input">
                <input disabled={!canSubmit}
                    ref={inputRef}
                    type="text"
                    placeholder="Escribí una palabra"
                    value={wordInput}
                    onChange={(e) => setWordInput(e.target.value)}
                />
            </div>

            <Button variant="primary" size="small" type="submit" disabled={!canSubmit}>
                Enviar
            </Button>
        </div>

        {schemaError && (
            <span className="game-error" role="alert">
                {schemaError}
            </span>
        )}
    </form>
    )
}

export default WordInput