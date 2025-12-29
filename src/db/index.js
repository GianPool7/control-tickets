const {Pool}=require("pg")

const pool=new Pool({
    host:Localhost,
    user:postgres,
    password:postgres,
    database:control_tickets,
    port:5432
})

pool.on("connect",()=>{
    console.log("postgresql");
})

module.exports=pool;
