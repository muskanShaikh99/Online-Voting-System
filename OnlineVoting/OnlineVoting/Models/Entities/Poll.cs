using System.ComponentModel.DataAnnotations;

namespace OnlineVoting.Models.Entities
{
    public class Poll
    {

        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; }

        public string Description { get; set; }

        [Required]
        public int CreatedById { get; set; } // Admin user ID

        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }


        public User CreatedBy { get; set; }
        public ICollection<Option> Options { get; set; }
        public ICollection<Vote> Votes { get; set; }
    }
}