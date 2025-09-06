using OnlineVoting.Models.Entities;

namespace OnlineVoting.Models.Dtos
{
    public class UserRegisterResponse
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public UserRole Role { get; set; }

        public bool IsActive { get; set; }
    }
}
