exports.apiError = (errorStatusCode, errorMessage) => {
    const error = new Error(errorMessage)
    error.status = errorStatusCode
    return error
}
