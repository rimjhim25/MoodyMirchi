
const getApiError = (error) => {

    // Request timed out
    if (
        error.code === "ECONNABORTED" ||
        error.code === "ETIMEDOUT"
    ) {
        return "The request took too long. Please try again.";
    }

    // Backend returned an error response
    if (error.response) {

        const message = error.response.data?.message;

        if (
            typeof message === "string" &&
            message.trim()
        ) {
            return message;
        }

        return "Something went wrong. Please try again.";
    }

    // Request was sent but no response was received
    if (error.request) {
        return "Unable to connect to the server. Please try again.";
    }

    // Unexpected error
    return "Something went wrong. Please try again.";
};

export default getApiError;
