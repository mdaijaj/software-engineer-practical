import express from "express";
import OrderController from '/'

const app = express();
app.use(express.json());


const orderController = new OrderController();
app.post("/post",)


const port = 8000;
app.listen(port, () => {
    console.log(`server is listening this port ${port}`)
})