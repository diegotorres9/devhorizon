import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface StarStore {
    starredIds: string[];
    handleStarToggle:(id: string) => void;
    clearStarredArray: () => void;
}

export const useStarStore = create<StarStore>()(
    persist(
        (set) => ({
            starredIds: [],
            handleStarToggle: (id: string) =>
                set((state) => {
                    const isStarred = state.starredIds.includes(id);
                    return {
                        starredIds: isStarred
                        ? state.starredIds.filter((prevId) => prevId !== id)
                        : [...state.starredIds, id],
                    };
                }),
            clearStarredArray: () => set({ starredIds: []})
        }),
        {
            name: 'starred',
            storage: createJSONStorage(() => localStorage),
        }
    )
);