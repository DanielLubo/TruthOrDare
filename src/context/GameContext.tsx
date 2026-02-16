/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Player, Question, Category } from '../types';
import { initialQuestions } from '../data/initialQuestion';

export interface GameContextType {
    // Data
    players: Player[];
    questions: Question[];
    selectedCategory: Category | null;
    currentPlayer: Player | null;

    // Functions
    setPlayers: (players: Player[]) => void;
    addQuestion: (question: Question) => void;
    editQuestion: (id: string, updateQuestion: Question) => void;
    deleteQuestion: (id: string) => void;
    markQuestionAsUsed: (id: string) => void;
    setSelectedCategory: (category: Category) => void;
    setCurrentPlayer: (player: Player | null) => void;
    resetGame: () => void;
    getAvailableQuestions: () => Question[];
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
    children: ReactNode;
}

export const GameProvider = ({ children }: GameProviderProps) => {
    // Initial State
    const [players, setPlayers] = useState<Player[]>([]);
    const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
    const [questions, setQuestions] = useState<Question[]>(initialQuestions);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    // Helpers
    const addQuestion = (question: Question) => {
        setQuestions([...questions, question]);
    };

    const editQuestion = (id: string, updateQuestion: Question) => {
        setQuestions((prevQuestions) => {
            return prevQuestions.map((q) => (q.id === id ? updateQuestion : q));
        });
    };

    const deleteQuestion = (id: string) => {
        setQuestions((prevQuestions) => {
            return prevQuestions.filter((question) => question.id !== id);
        });
    };

    const markQuestionAsUsed = (id: string) => {
        setQuestions((prevQuestions) => {
            return prevQuestions.map((q: Question) => {
                if (q.id === id) {
                    return { ...q, usedAt: new Date() };
                } else {
                    return q;
                }
            });
        });
    };

    const resetGame = () => {
        setQuestions(questions.map((q) => ({ ...q, usedAt: null })));

        setCurrentPlayer(null);
        setSelectedCategory(null);
    };

    const getAvailableQuestions = () => {
        return questions.filter((q) => {
            const matchesCategory = q.category === selectedCategory;
            const isNotUsed = !q.usedAt;
            const genderCategory = q.genderCategory === 'BOTH' || q.genderCategory === currentPlayer?.gender;

            return matchesCategory && isNotUsed && genderCategory;
        });
    };

    const value = {
        // Date
        players,
        questions,
        selectedCategory,
        currentPlayer,
        // Methods
        setPlayers,
        addQuestion,
        editQuestion,
        deleteQuestion,
        markQuestionAsUsed,
        setSelectedCategory,
        setCurrentPlayer,
        resetGame,
        getAvailableQuestions,
    };

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGameContext = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGameContext debe usarse dentro de GameProvider');
    return context;
};
