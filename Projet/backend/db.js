const mysql = require('mysql2');

const connection =mysql.createConnection({
    host:'localhost',
    database:'votting_system',
    user:'root',
    password:''

});
connection.connect(function(error){
    if(error){
throw error;
    }
    else{
     console.log('Mysql database is connected successfully!');
    }
})
module.exports=connection;
