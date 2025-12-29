const express=require('express')

const app=express()

app.use(express.json());

listas=[
    {id:1,titulo:'mantenimiento de maquinas',descripcion:'primero el 5to piso'},
    {id:2,titulo:'cambiar placa',descripcion:'placa basica'},
    {id:3,titulo:'aumentar memoria ram',descripcion:' 16gb de ram'},
]

app.get('/task',(req,res)=>{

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



const PORT=3000

app.listen(PORT,()=>{
    console.log(' el servidor corriendo en el puerto 3000 ');
})
