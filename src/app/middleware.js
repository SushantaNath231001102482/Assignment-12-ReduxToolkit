export const actionLogger = (store) => (next) => (action) => {
  console.groupCollapsed(`[Redux] ${action.type}`);
  console.log("Action:", action);

  const result = next(action);

  console.log("Updated State:", store.getState());
  console.groupEnd();

  return result;
};