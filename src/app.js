import express from "express";

let app = express();

app.get("/", (req, res) => {
	res.status(200).send("A API está funcionando!");
});

app.get("/livros", (req, res) => {
    res.status(200).json({
        livro: "okay, já sei que está funcionando"
    })
})

app.listen(3000, () => {
	console.log("http://localhost:3000");
});
