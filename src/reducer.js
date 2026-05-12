export const initialState = {
  basket: [],
  user: null,
  searchTerm: "", 
  isSidebarOpen: false, 
};


export const getBasketTotal = (basket) =>
  basket?.reduce((amount, item) => item.price + amount, 0);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item],
      };
    case "REMOVE_FROM_BASKET":
    
      const index = state.basket.findIndex((item) => item.id === action.id);
      let newBasket = [...state.basket];
      if (index >= 0) {
        newBasket.splice(index, 1);
      }
      return { ...state, basket: newBasket };
    case "SET_SIDEBAR_OPEN":
      return {
        ...state,
        isSidebarOpen: action.isSidebarOpen,
      };
    case "SET_SEARCH_TERM": // New action to set the search term
      return {
        ...state,
        searchTerm: action.searchTerm,
      };
    case "SET_USER":
      return { ...state, user: action.user };
    default:
      return state;
  }
};

export default reducer;
