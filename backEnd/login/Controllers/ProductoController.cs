using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using login.Custom;
using login.Models;
using login.Models.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;

namespace login.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class ProductoController : ControllerBase
    {
        private readonly LoginContext _loginContext;

        public ProductoController(LoginContext loginContext)
        {
            _loginContext = loginContext;
        }

        [HttpGet]
        [Route("Lista")]

        public async Task<IActionResult> Lista()
        {
            var lista = await _loginContext.Productos.ToListAsync();
            var total = lista.Count;


            return StatusCode(StatusCodes.Status200OK, new
            { total,
                value = lista
            });
        }

        [HttpGet]
        [Route("{id}")]

        public async Task<IActionResult> GetProductoById(int id)
        {
            var productoId = await _loginContext.Productos.FirstOrDefaultAsync(p => p.IdProducto == id);

            if (productoId == null)
            {
                return NotFound($"Producto con el ID {id}, no encontrado");

            }
            return Ok(productoId);
        }

        [HttpPost]
        [Route("ProductoCrear")]

        public async Task<IActionResult> ProductoCrear(ProductosDTO objeto)
        {
            if (objeto == null)
            {
                return BadRequest("datos del producto invalidos");
            }

            //convetidos en DTO en entidad
            try
            {
                var producto = new Producto
                {
                    Nombre = objeto.Nombre,
                    Marca = objeto.Marca,
                    Precio = objeto.Precio,
                };

                await _loginContext.Productos.AddAsync(producto);
                await _loginContext.SaveChangesAsync();

                //retornamos la ruta hacia el nuevo cursor creado
                return CreatedAtAction(nameof(GetProductoById), new { id = producto.IdProducto }, objeto);
            }
            catch (Exception ex) {
                return StatusCode(500, $"Error del servidor: {ex.Message}");
            }
        }

        [HttpPut]
        [Route("ProductoActualizar/{id}")]

        public async Task<IActionResult> ProductoActualizar(int id, [FromBody] ProductosDTO productosDTO)
        {
            var producto = await _loginContext.Productos.FindAsync(id);

            if (producto == null)
            {
                return NotFound();
            }

            //se actuliza el objero
            producto.Nombre= productosDTO.Nombre;
            producto.Precio= productosDTO.Precio;
            producto.Marca= productosDTO.Marca;

            try
            {
                await _loginContext.SaveChangesAsync();
                return Ok(producto);
            }
            catch (DbUpdateException)
            {
                return StatusCode(500, "Error al actualizar el producto.");
            }

        }

        [HttpDelete]
        [Route("ProductoEliminar/{id}")]

        public async Task<IActionResult> ProductoEliminar(int id)
        {
            var producto = await _loginContext.Productos.FindAsync(id);

            if(producto == null)
            {
                return NotFound();
            }

            //se elimina el producto
            _loginContext.Productos.Remove(producto);

            try
            {
                //se guarda la tabla luego de eliminar
                await _loginContext.SaveChangesAsync();
                 return NoContent(); 
            }
            catch(DbUpdateException)
            {
                return StatusCode(500, "se elimino el producto exitosamente!!");
            }
        }
    }
}
