const express = require("express");
const { add, multiply ,mod} = require("./math");

const app = express();

app.get("/health", (req, res) => {
    res.json({
        status: "UP",
        service: "jenkins-node-demo",
        version: process.env.APP_VERSION || "dev"
    });
});

app.get("/api/add", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: "a and b must be valid numbers"
        });
    }

    return res.json({
        result: add(a, b)
    });
});

app.get("/api/multiply", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: "a and b must be valid numbers"
        });
    }

    return res.json({
        result:  multiply(a, b)
    });
});

app.get("/api/mod", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (b === 0) {
        return res.status(400).json({ error: "Cannot divide by zero" });
    }

    res.json({ result: mod(a, b) });
});
module.exports = app;