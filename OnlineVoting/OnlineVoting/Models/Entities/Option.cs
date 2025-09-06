using System.ComponentModel.DataAnnotations;

namespace OnlineVoting.Models.Entities
{
    public class Option
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int PollId { get; set; }

        [Required]
        [MaxLength(200)]
        public string OptionText { get; set; }

        public int VoteCount { get; set; } = 0;

        public ICollection<Vote> Votes { get; set; }
        public Poll Poll { get; set; }

    }
}