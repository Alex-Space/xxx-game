// TODO: Zustand state

// import {create} from 'zustand'

// const useStore = create(set => ({
//     bears: 0,
//     increasePopulation: () => set(state => ({ bears: state.bears + 1 })),
//     removeAllBears: () => set({ bears: 0 }),
//     updateBears: newBears => set({ bears: newBears }),
// }));

// interface BearState {
//     bears: number;
//     increase: (by: number) => void;
// }

// const useBearStore = create<BearState>()(set => ({
//     bears: 0,
//     increase: by => set(state => ({ bears: state.bears + by })),
// }));

// interface IProfileSettingsState {
//     tab: number;
// }

// const useProfileSettingsStore = create<IProfileSettingsState>()(set => ({
//     tab: 1,
//     updateProfileSettings: newSettings => set({ profileSettings: newSettings }),
// }));