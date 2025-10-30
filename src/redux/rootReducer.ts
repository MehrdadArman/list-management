import { combineReducers } from "redux";

import itemsReducer from "./items/slice";

const rootReducer = combineReducers({
  items: itemsReducer,
});

export default rootReducer;
