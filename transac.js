var exp=require('express')
var cors = require('cors')        //for react project
var con=require('./db2')
const bodyParser=require('body-parser');
var app=exp()
app.use(bodyParser.json());
/*app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*"); // Allow all origins
  res.header("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS,POST,PUT,DELETE"); // Allow specific methods
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization"); // Allow specific headers
  next();
});*/


   app.use(cors());     //it is used for react project otherwise table not shown     
  
app.get('/', (req, res)=>{
    res.send('<h1>NODE JS REST API</h1>');
});



app.get('/userT', async (req, res)=>{
    try
    {
        
        var result=await con.query('select * from transac')
        //res.json({ status:200,emp: result.rows});
        res.send(result.rows);
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});




app.get('/userById', async (req, res)=>{
    try
    {
        const {id}=req.body;   //user input
        var result=await con.query('select * from transac where id=$1',[id])
        let ln=result.rows.length;
        console.log(ln);
        if(ln>0)
        {
             res.json({ status:200,emp:result.rows});
        }
        else{
             res.json({ status:401,msg:"No Employee Found"});
        }
       
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});

   


app.delete('/delById', async (req, res)=>{
    try
    {
        const {id}=req.body;   //user input
        var result=await con.query('Delete from transac where id=$1',[id])
        res.json({ status:200,message:"Delete Success"});
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});







app.post('/adduser', async (req, res)=>{
    try
    {
        const {type,amount,category,transaction_date}=req.body;   //user input
        var result=await con.query('insert into transac(type,amount,category,transaction_date)values ($1,$2,$3,$4) RETURNING * ',[type,amount,category,transaction_date])
        res.json({ status:200,message:"Insert Success"});
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});




/*

app.put('/updtuser', async (req, res)=>{
    try
    {
        const {name,email,mobile,age,city,id}=req.body;   //user input
        var result=await con.query('Update contact set name=$1,email=$2,mobile=$3,age=$4,city=$5 where id=$6 RETURNING *',[name,email,mobile,age,city,id])
        res.json({ status:200,message:"Update Success"});
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});




app.patch('/patchuser', async (req, res)=>{
    try
    {
        const {name,id}=req.body;   //user input
        var result=await con.query('Update contact set name=$1 where id=$2 RETURNING *',[name,id])
        res.json({ status:200,message:"Update Success"});
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});

*/


/*


//------------------Login API----------------------

app.post('/login', async (req, res)=>{
    try
    {
        const {name,mobile}=req.body;   //user input
        var result=await con.query('select name,mobile from contact where name=$1 and mobile=$2',[name,mobile])
        let ln=result.rows.length;
        console.log(ln);
        if(ln>0)
        {
            res.send({ status:200,message:"Login Successful"});
        }
        else{
            res.send({ status:400,message:"Login Failed"});

        }
        
    }
    catch(err)
    {
        console.error(err.message);
        res.status(500).send('{status:401}');
    }    
});








app.get('/user', async (req, res)=>{
    var result=await con.query('select * from contact')
    res.json({ users: result.rows});

});



app.get('/contact', (req, res)=>{
    res.send('<h1>Employee REST API</h1>');

});  

*/


app.listen(3000, '127.0.0.1',()=>{
   console.log('Listening on 127.0.0.1:3000');
});