import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { League } from '../pages/scoreboard/Scoreboard.model';

interface ScoreboardState {
    selectedLeague: League | null;
}

const initialState: ScoreboardState = {
    selectedLeague: null,
};

export const scoreboardSlice = createSlice({
    name: 'scoreboard',
    initialState,
    reducers: {
        setSelectedLeague: (state, action: PayloadAction<League>) => {
            state.selectedLeague = action.payload;
        },
        clearSelectedLeague: (state) => {
            state.selectedLeague = null;
        },
    },
});

export const { setSelectedLeague, clearSelectedLeague } = scoreboardSlice.actions;
export default scoreboardSlice.reducer;
