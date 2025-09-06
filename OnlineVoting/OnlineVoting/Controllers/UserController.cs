

using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OnlineVoting.Data;
using OnlineVoting.Models.Dtos;
using OnlineVoting.Models.Entities;

namespace OnlineVoting.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {

        private readonly VotingDbContext context;
        private readonly IConfiguration  config;

        public UserController(VotingDbContext dbcontext, IConfiguration dbconfig)
        {
            this.context = dbcontext;
            this.config = dbconfig;
        }

        
        


        [HttpPost("register")]
        public async Task<IActionResult> registerUser([FromBody] UserRegisterDto userDto)
        {
            if (userDto == null) return BadRequest("User data is required.");

            string hashedPassword = BCrypt.Net.BCrypt.HashPassword(userDto.Password);

            var user = new User
            {
                Name = userDto.Name,
                Email = userDto.Email,
                PasswordHash = hashedPassword, // store hashed password
                Role = userDto.Role
            };

            context.Users.Add(user);
            await context.SaveChangesAsync();

            var response = new UserRegisterResponse
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role
            };

            return Ok(response);

        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] UserLoginDto loginDto)
        {
            var user = await context.Users.FirstOrDefaultAsync(u => u.Email == loginDto.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
            {
                return Unauthorized("Invalid credentials");
            }

            // Create claims
            var claims = new[]
            {
        new Claim(JwtRegisteredClaimNames.Sub, user.Email),
        new Claim("role", user.Role.ToString()),
        new Claim("name", user.Name),
        new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
    };

            // Generate token
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: config["Jwt:Issuer"],
                audience: config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddMinutes(Convert.ToDouble(config["Jwt:ExpireMinutes"])),
                signingCredentials: creds
            );

            return Ok(new
            {
                token = new JwtSecurityTokenHandler().WriteToken(token),
                user.Id,
                user.Name,
                user.Email,
                Role = user.Role.ToString()
            });
        }
        


        

        //to get all users
        //[HttpGet("getAllUsers")]
        //public async Task<IActionResult> getUsers()
        //{
        //    var users = await context.Users
        //        .Select(u => new
        //        {
        //            u.Id,
        //            u.Name,
        //            u.Email,
        //            u.Role
        //        })
        //        .ToListAsync();

        //    return Ok(users);
        //}

        //get user by Id

        [HttpGet("{id}")]

        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await context.Users
                .Where(u => u.Id == id)
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.Email,
                    u.Role
                })
                .FirstOrDefaultAsync();

            if (user == null)
                return NotFound("User Not found ");
            return Ok(user);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, [FromBody] UpdateUserDto userUpdate)
        {
            var user = await context.Users.FindAsync(id);

            if (user == null)
                return NotFound("User Not Found");

            user.Name = userUpdate.Name;
            user.Email = userUpdate.Email;

            await context.SaveChangesAsync();
            return Ok(new { user.Id, user.Name, user.Email, user.Role });


        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await context.Users.FindAsync(id);
            if (user == null)
                return NotFound("User Not Found");
            context.Users.Remove(user);
            await context.SaveChangesAsync();

            return Ok("user deleted Successfullt");


        }
    }
}
