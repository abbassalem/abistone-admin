// sharedThunks.js

export const handleApiError = (error) => {
  return (dispatch) => {
    dispatch(showErrorNotification(error.message));
    dispatch(logError(error));
  };
};