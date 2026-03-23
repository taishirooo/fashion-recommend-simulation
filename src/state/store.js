const state = {
  currentUser: 0,
  activeItem:  null,
  viewHistory: [],
  running:     false,
};

export const getState    = () => ({ ...state });
export const setState    = (patch) => Object.assign(state, patch);
export const pushHistory = (itemId) => state.viewHistory.push(itemId);
export const resetState  = () => {
  state.activeItem  = null;
  state.viewHistory = [];
  state.running     = false;
};
