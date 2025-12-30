const express=require('express');
const pool = require("./src/db/index.js"); // IMPORTANTE

const app=express()

app.use(express.json());

listas=[
    {id:1,titulo:'mantenimiento de maquinas',descripcion:'primero el 5to piso'},
    {id:2,titulo:'cambiar placa',descripcion:'placa basica'},
    {id:3,titulo:'aumentar memoria ram',descripcion:' 16gb de ram'},
]

app.get('/tickets',(req,res)=>{

    res.status(200).json({
        // 'status':'ok',
        data: listas
    })

})

app.get('/task/:id',(req,res)=>{
    const id=Number(req.params.id)

    const task=listas.find(t=>t.id==id)

    res.status(200).json({
        // id:id,
        tarea:task
    })

    console.log(id);
    

})


app.get('/estados',async(req,res)=>{
    const data=await pool.query('SELECT * FROM estados')
    res.status(200).json({
        data:data.rows
    })
})

app.post('/estados',async(req,res)=>{
    const {nombre}=req.body
    const newEstados=await pool.query('INSERT INTO estados (nombre) values ($1) RETURNING *',[nombre])
    res.status(201).json({
        status: true,
        data : newEstados.rows
    })
})

app.get('/usuarios',async(req,res)=>{
    const dataUser=await pool.query('SELECT * FROM users')

    res.status(200).json({
        data : dataUser.rows
    })

})

app.post('/usuarios',async(req,res)=>{

    const {nombres,apellidos,id_estado,cargo}=req.body

    const newUser=await pool.query('INSERT INTO users (nombres,apellidos,id_estado,cargo) values ($1,$2,$3,$4) RETURNING *',[nombres,apellidos,id_estado,cargo])

    res.status(200).json({
        data:newUser.rows
    })

})

app.patch('/usuarios/:id',async(req,res)=>{
    const id=Number(req.params.id)
    const {nombres,apellidos,id_estado,cargo}=req.body

    const editUser=await pool.query('UPDATE users set nombres=$1,apellidos=$2,id_estado=$3,cargo=$4 where id=$5 RETURNING *',[nombres, apellidos, id_estado, cargo, id])

    res.status(202).json({
        data:editUser.rows
    })

})

app.get('/usuario',async(req,res)=>{
    
    const { estado } =req.query

    let id="";

    if (estado==='Contratado') {
        id=2
    }else if(estado==="Despedido"){
        id=3
    }

    const dataFilter=await pool.query('SELECT * FROM users WHERE id_estado=$1 ',[id])

    res.status(200).json({
        data:dataFilter.rows,
        id:id
    })

})


const PORT=3000

app.listen(PORT,()=>{
    console.log(' el servidor corriendo en el puerto 3000 ');
})
