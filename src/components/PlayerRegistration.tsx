import { useState } from 'react';
import { useGameContext } from '../context/GameContext';

//Interfaces
import type { Gender } from '../types';

// Components UI
import { Button } from './ui/Button';
import { Input } from './ui/Input';

import { v4 as uuidv4 } from 'uuid';
import styles from './PlayerRegistration.module.css';

export const PlayerRegistration = () => {
    // States Player One
    const [playerOneName, setPlayerOneName] = useState('');
    const [playerOneGender, setPlayerOneGender] = useState<Gender>('MALE');

    const [playerTwoName, setPlayerTwoName] = useState('');
    const [playerTwoGender, setPlayerTwoGender] = useState<Gender>('FEMALE');

    const [error, setError] = useState({ player1: '', player2: '' });

    // Context
    const { setPlayers } = useGameContext();

    const validateForm = (): boolean => {
        const newErrors = {
            player1: validatePlayerName(playerOneName),
            player2: validatePlayerName(playerTwoName),
        };

        if (playerOneName.trim().toLowerCase() === playerTwoName.trim().toLowerCase()) {
            newErrors.player2 = 'EL nombre debe ser diferente al primer jugador';
        }

        setError(newErrors);

        return !newErrors.player1 && !newErrors.player2;
    };

    const validatePlayerName = (userName: string): string => {
        if (!userName.trim()) {
            return 'El nombre es requerido';
        } else if (userName.trim().toLowerCase().length < 2) {
            return 'El nombre debe tener al menos 2 caracteres';
        }
        return '';
    };

    const handleSubmit = () => {
        if (!validateForm()) return;

        const players = [
            {
                id: uuidv4(),
                playerName: playerOneName.trim(),
                gender: playerOneGender,
            },
            {
                id: uuidv4(),
                playerName: playerTwoName.trim(),
                gender: playerTwoGender,
            },
        ];

        setPlayers(players);

        console.log(`Jugadores registrados: `, players);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Registro de Jugadores</h1>

            <div className={styles.player__card}>
                <h2 className={styles.player__title}>Jugador 1</h2>
                <Input
                    label="Nombre"
                    value={playerOneName}
                    onChange={setPlayerOneName}
                    error={error.player1}
                    placeholder='"EJ: Daniel'
                />

                <div className={styles.gender__group}>
                    <label>Genero:</label>
                    <label>
                        <input
                            type="radio"
                            name="playerOne-Gender"
                            value="MALE"
                            checked={playerOneGender === 'MALE'}
                            onChange={(e) => setPlayerOneGender(e.target.value as Gender)}
                        />
                        Masculino
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="playerOne-Gender"
                            value="FEMALE"
                            checked={playerOneGender === 'FEMALE'}
                            onChange={(e) => setPlayerOneGender(e.target.value as Gender)}
                        />
                        Femenino
                    </label>
                </div>
            </div>

            <div className={styles.player__card}>
                <h2 className={styles.player__title}>Jugador 2</h2>
                <Input
                    label="Nombre"
                    value={playerTwoName}
                    onChange={setPlayerTwoName}
                    error={error.player2}
                    placeholder='"EJ: Linda'
                />

                <div className={styles.gender__group}>
                    <label>Genero:</label>
                    <label>
                        <input
                            type="radio"
                            name="playerTwo-Gender"
                            value="MALE"
                            checked={playerTwoGender === 'MALE'}
                            onChange={(e) => setPlayerTwoGender(e.target.value as Gender)}
                        />
                        Masculino
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="playerTwo-Gender"
                            value="FEMALE"
                            checked={playerTwoGender === 'FEMALE'}
                            onChange={(e) => setPlayerTwoGender(e.target.value as Gender)}
                        />
                        Femenino
                    </label>
                </div>
            </div>

            <Button variant="primary" onClick={handleSubmit}>
                Iniciar Juego
            </Button>
        </div>
    );
};
