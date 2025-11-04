CREATE DATABASE login

use login

create table users (
idUsuario int primary key identity,
nombre varchar (50),
correo varchar(50),
clave varchar(50)
)

ALTER TABLE users
ALTER COLUMN clave VARCHAR(64);



create table productos(
idProducto int primary key identity,
nombre varchar (100),
marca varchar (50),
precio decimal(10,2)
)


select * from productos
select * from users

insert into productos(nombre, marca,precio) values ('laptop color negro', 'PH', 4200)
insert into productos(nombre, marca,precio) values ('laptop color rojo', 'PH', 4700)
insert into productos(nombre, marca,precio) values ('laptop color gris', 'DELL', 5700)


select NEWID()
Select len('12326BAA-CD9B-492D-A6BD-1406190E9003')
 

