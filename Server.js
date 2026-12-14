import  express  from 'express';
import  axios  from 'axios';
import { client } from './config/Redis.js';
const app = express();

app.use(express.json());

    app.get('/products' , async(req,res)=>{
        try{
        const cachedData = await client.get('products');

        if(!cachedData){
        const response = await axios.get('https://dummyjson.com/products?delay=1500');
        await client.set('products',JSON.stringify(response.data), { EX:5 });
        // console.log(await client.ttl('products'));
        return res.json(response.data);
        }
        
            return res.json(JSON.parse(cachedData));

        }catch(error){
            console.log(error);
            return res.status(500).json({
                    message :" Something went wrong"
            });
        }
    })
   
app.listen(8000, () => {
    console.log("app is listening at port 8000")
            });