using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using login.Custom;
using login.Models;
using login.Models.DTOs;
using Microsoft.AspNetCore.Authorization;


namespace login.Controllers
{
    [Route("api/[controller]")]
    [AllowAnonymous]
    [ApiController]
    public class AccesoController : ControllerBase
    {
        private readonly LoginContext _loginContext;
        private readonly Utilidades _utilidades;    

        public AccesoController(LoginContext loginContext, Utilidades utilidades)
        {
            _loginContext = loginContext;
            _utilidades = utilidades;
        }

        [HttpGet]
        [Route("lista")]
        public async Task<IActionResult> lista ()
        {
            var lista = await _loginContext.Users.ToListAsync();
            var total = lista.Count;
            {
                return StatusCode(StatusCodes.Status200OK, new
                {
                    total,
                    value = lista
                });
            }
        }
        [HttpGet]
        [Route("buscarUsuario/{id}")]
        public async Task<IActionResult> getUsersById (int id)
        {
            var usuarioId = await _loginContext.Users.FirstOrDefaultAsync(u => u.IdUsuario == id);
            if (usuarioId == null)
            {
                return NotFound($"usuario con el {id} no se encontro");
            }
            return Ok(usuarioId);
        }


        [HttpPost]
        [Route("Registrarse")]
        public async Task<IActionResult> Registrarse (UsuariosDTO objeto)
        {
            var modeloUsuario = new User
            {
                Nombre = objeto.Nombre,
                Correo = objeto.Correo,
                Clave = _utilidades.encriptarSHA256(objeto.Clave), //encriptamos
            };

            await _loginContext.Users.AddAsync(modeloUsuario);
            await _loginContext.SaveChangesAsync();

            if (modeloUsuario.IdUsuario != 0)
             
                return StatusCode(StatusCodes.Status200OK, new{isSuccess = true });
              else
                return StatusCode(StatusCodes.Status200OK, new{isSuccess = false});
            
        }

        [HttpPut]
        [Route("actualizarUsuario/{id}")]

        public async Task<IActionResult> actualizarUsuario(int id, [FromBody] UsuariosDTO usuariosDTO)
        {
            var usuario = await _loginContext.Users.FindAsync(id);
            if (usuario == null)
            {
                return NotFound();
            }
            //actualizar Usuario
            usuario.Nombre = usuariosDTO.Nombre;
            usuario.Correo = usuariosDTO.Correo;
         
            try
            {
                await _loginContext.SaveChangesAsync();
                return Ok(usuario);

            }catch (DbUpdateException) {
                return StatusCode(500, "Error al actualizar");
            }
        }

        [HttpDelete]
        [Route("eliminarUsuario/{id}")]
        public async Task<IActionResult> eliminarUsuario(int id)
        {
            var eliminaUsuario = await _loginContext.Users.FindAsync(id);
            if(eliminaUsuario == null)
            {
                return NotFound();
            }

            _loginContext.Remove(eliminaUsuario);

            try
            {
                await _loginContext.SaveChangesAsync();
                return NoContent();
            }
            catch (DbUpdateException)
            {
                return StatusCode(500, "se elimino el usuario exitosamente!!");
            }
            
        }
         
        [HttpPost]
        [Route("Login")]
        public async Task<IActionResult>Login (LoginDTO objeto)
        {
            var usuarioEncontrado = await _loginContext.Users
                .Where(u=>
                    u.Correo==objeto.Correo &&
                    u.Clave == _utilidades.encriptarSHA256(objeto.Clave)
                    ).FirstOrDefaultAsync();

            if (usuarioEncontrado == null)
                return StatusCode(StatusCodes.Status200OK, new {isSuccess = false, token = "", nombre="" });
            var token = _utilidades.generarJWT(usuarioEncontrado);
            return StatusCode(StatusCodes.Status200OK, new 
                {
                    isSuccess = true, 
                    token = token,
                    nombre = usuarioEncontrado.Nombre
                });
        }


        [HttpGet]
        [Route("ValidarToken")]
        public IActionResult ValidarToken([FromQuery]string token)
        {
            bool respuesta= _utilidades.validarToken(token);  
           return StatusCode(StatusCodes.Status200OK, new { isSuccess = respuesta });
        }

        [HttpGet]
        [Route("obtenerUsuarios")]
        public async Task<IActionResult> obtenerUsuario()
        {
            var datos = await _loginContext.Users
                .Select(u => new
                {
                    u.IdUsuario,
                    u.Correo,
                    u.Nombre
                })
                .ToListAsync();
            return StatusCode(StatusCodes.Status200OK, new { value = datos });
        }
    }
}


