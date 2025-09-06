using System.ComponentModel.DataAnnotations;

namespace OnlineVoting.Models.Entities
{
    public class Vote
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required]
        public int PollId { get; set; }

        [Required]
        public int OptionId { get; set; }

        // Navigation properties
        public User User { get; set; }
        public Poll Poll { get; set; }
        public Option Option { get; set; }

    }
}