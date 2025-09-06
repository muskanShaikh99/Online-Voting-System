using System.ComponentModel.DataAnnotations;

namespace OnlineVoting.Models.Dtos
{
    public class CreatePollDto
    {

        public string Title { get; set; }

        public string Description { get; set; }

        public int CreatedById { get; set; } 

        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
    }
}
