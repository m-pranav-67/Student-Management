    function validateSchema(req, res, next) {
        const { name, email, department, age } = req.body || {};

        if (typeof name !== "string" || typeof email !== "string" || typeof department !== "string" || typeof age !== "number" || Number.isNaN(age)) {
            return res.status(400).json({ message: "Invalid Input type", success: false });
        }
        if (!name.trim() || !email.trim() || !department.trim()) {
            return res.status(400).json({ message: "Missing required fields", success: false });
        }
        if (age < 18 || age > 50) {
            return res.status(400).json({ message: "Age must be between 18 and 50", success: false });
        }

        next();
    }

    export default validateSchema;
