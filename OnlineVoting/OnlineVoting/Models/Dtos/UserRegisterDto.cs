using OnlineVoting.Models.Entities;

namespace OnlineVoting.Models.Dtos
{
    public class UserRegisterDto
    {

        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; } // plain password; will be hashed before saving
        public UserRole Role { get; set; }
    }
}
