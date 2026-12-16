import  express  from 'express';
import  axios  from 'axios';
import { client } from './config/Redis.js';
const app = express();

app.use(express.json());

         const rateLimiter = async(req,res,next)=>{
            const  ip  = req.ip;

            const key = `rate-limit:${ip}`;

            const count = await client.incr(key);

            if(count===1){
              await client.expire(key , 60);
            }

            if(count > 5){
                return res.status(429).json({
                    message: "too many request"
                })
            }

            next();

    }

    app.get('/products' , rateLimiter, async(req,res)=>{
        try{
        const cachedData = await client.get('products');

        if(!cachedData){
            console.log("Cache Miss")
        const response = await axios.get('https://dummyjson.com/products?delay=1500');
        await client.set('products',JSON.stringify(response.data), { EX:5 });
        // console.log(await client.ttl('products'));
        return res.json(response.data);
        }

            console.log("cache hit")
            return res.json(JSON.parse(cachedData));

        }catch(error){
            console.log(error);
            return res.status(500).json({
                    message :" Something went wrong"
            });
        }
    })


    app.get('/products/:id' , async(req,res) => {

           try{ 
            const { id } = req.params;

            const cachedData = await client.get(`products:${id}`);
            
            if(!cachedData){

            const response = await axios.get(`https://dummyjson.com/products/${id}`);
             await  client.set(`products:${id}`, JSON.stringify(response.data), {EX:60})  ;      
            return res.json(response.data);

            }

            return res.json(JSON.parse(cachedData));

        }catch(error){
            console.log(error);
            return res.status(500).json({
                message: "Something went wrong"
            })
        }
    })


    app.patch('/products/:id' , async(req,res)=>{

        const {id} = req.params;
        const updatedData = req.body;

        const response = await axios.patch(`https://dummyjson.com/products/${id}` , updatedData);

        await client.del(`products:${id}`);

        return res.json(response.data);
    })

   
   
app.listen(8000, () => {
    console.log("app is listening at port 8000")
            });