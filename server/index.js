const express= require ('express');
const cors= require ('cors');
const application = express();
const PORT = process.env.PORT || 4000;
application.use(cors());
application.use(express.json());
application.get('/',(req,res) => {


res.send('Api is working');

});
application.listen(PORT,()=>{
    console.log(`Server running on port http://localhost:${PORT}`);
})