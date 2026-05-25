import { app } from "./config/expressConfig";

const port= Number(process.env.PORT) || 3000;

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
})