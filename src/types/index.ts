export type Category = 'SUAVE' | 'MEDIO' | 'PICANTE';

export type Gender = 'FEMALE' | 'MALE';

export interface Player {
    id: string;
    playerName: string;
    gender: Gender;
}

export interface Question {
    id: string;
    type: 'TRUTH' | 'DARE';
    genderCategory?: Gender | 'BOTH';
    category: Category;
    text: string;
    usedAt?: Date | null;
    createdBy?: string;
}
