using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace OnlineVoting.Models.Entities
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(40)]
        public string Name { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        public string PasswordHash {  get; set; }

        [Required]
        public UserRole Role { get; set; } 

        //public ICollection<Vote>Votes { get; set; }
        public ICollection<Vote> Votes { get; set; } = new List<Vote>();

        public bool IsActive { get; set; } = false; 

    }


}
