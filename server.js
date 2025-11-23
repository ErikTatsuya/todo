const express = require("express");
const app = express();
const port = 3000;

app.get("/test", (req, res) => {
	res.status(200).json({ message: "ok" });
});

app.listen(port, () => {
	console.log(`server rodando na porta ${port}`);
	console.log(`localhost:${port}/test`);
});
