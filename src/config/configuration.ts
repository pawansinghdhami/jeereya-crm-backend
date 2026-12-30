export default () => ({
    app: {
        name: process.env.APP_NAME || "Jeereya CRM",
        environment: process.env.NODE_ENV || "development",
        PORT: parseInt(process.env.PORT || "3000", 10), 
    },
});